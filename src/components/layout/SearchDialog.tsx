import { Component, FileText, Palette, Search } from 'lucide-react'
import { useNavigate } from 'react-router'
import { findSection, UPDATE_DOT_SECTION_IDS } from '@/components/layout/nav-config'
import { UpdateDot } from '@/components/layout/UpdateDot'
import { Command, type CommandEntry } from '@/components/ui/command'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { currentRelease } from '@/data/releases'
import { recentDocs, searchIndex } from '@/data/search-index'
import { isUpdatedInRelease } from '@/lib/freshness'
import { makeSnippet, search, tokenize, type SearchKind, type SearchRecord } from '@/lib/search'

/** 이 문서가 업데이트 점을 보일 자격이 있는가 — 세 섹션 소속이고, 이번 릴리스에서 바뀌었는가 */
function showsUpdateDot(to: string, updatedAt: string | undefined): boolean {
  if (!updatedAt) return false
  if (!UPDATE_DOT_SECTION_IDS.has(findSection(to).id)) return false
  return isUpdatedInRelease(updatedAt, currentRelease.publishedAt)
}

const KIND_ICON: Record<SearchKind, typeof Search> = {
  component: Component,
  doc: FileText,
  token: Palette,
}

/** 매치어만 강조한다. 첫 낱말 하나만 칠한다 — 여러 개를 칠하면 줄이 얼룩덜룩해진다 */
function Mark({ text, token }: { text: string; token: string }) {
  const at = token ? text.toLowerCase().indexOf(token) : -1
  if (at === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-info/20 text-info-on-tint rounded-xs bg-none text-body-2-semibold">
        {text.slice(at, at + token.length)}
      </mark>
      {text.slice(at + token.length)}
    </>
  )
}

/*
 * 인덱스의 문서 하나가 Command 항목 하나다. value는 종류와 경로와 제목을 이어 만든다.
 * 토큰 여러 개가 같은 문서로 가므로 경로만으로는 겹친다.
 */
const recordKey = (record: SearchRecord) => `${record.kind}:${record.to}:${record.title}`
const RECORDS = new Map(searchIndex.map((record) => [recordKey(record), record]))
const ENTRIES: CommandEntry[] = searchIndex.map((record) => ({ value: recordKey(record), label: record.title }))

/*
 * 순위와 묶음은 lib/search가 정하고 Command는 그 순서대로 그리기만 한다. 이름이나
 * 별칭이 맞은 결과가 맨 앞 묶음에 오고, 나머지는 종류(컴포넌트, 문서, 토큰)별로 온다.
 * 빈 질의는 무엇을 칠 수 있는지 가르치는 자리라 전체 목록 대신 방금 바뀐 문서를 보인다.
 */
function searchFilter(_entries: CommandEntry[], query: string): CommandEntry[] {
  if (!query.trim()) {
    return recentDocs.map((record) => ({ value: recordKey(record), label: record.title, group: '최근 갱신' }))
  }
  return search(query, searchIndex).flatMap((group) =>
    group.hits.map((hit) => ({ value: recordKey(hit), label: hit.title, group: group.label })),
  )
}

/* 결과 한 줄. 아이콘, 매치 강조, 발췌(없으면 한 줄 설명), 경로를 그린다 */
function SearchHitRow({ entry, query }: { entry: CommandEntry; query: string }) {
  const record = RECORDS.get(entry.value)
  if (!record) return entry.label
  const token = tokenize(query)[0] ?? ''
  const snippet = token && record.body ? makeSnippet(record.body, token) : undefined
  const Icon = KIND_ICON[record.kind]
  return (
    <>
      <Icon size={15} className="text-muted-foreground mt-0.5 shrink-0" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-label-1-medium">
            <Mark text={record.title} token={token} />
          </span>
          {showsUpdateDot(record.to, record.updatedAt) && <UpdateDot />}
        </span>
        {snippet && (
          <span className="text-muted-foreground mt-0.5 line-clamp-2 block text-caption-1-regular">
            {snippet[0]}
            <mark className="bg-info/20 text-info-on-tint rounded-xs text-caption-1-semibold">{snippet[1]}</mark>
            {snippet[2]}
          </span>
        )}
        {!snippet && record.summary && (
          <span className="text-muted-foreground mt-0.5 line-clamp-1 block text-caption-1-regular">
            {record.summary}
          </span>
        )}
        <span className="text-muted-foreground mt-1 block text-caption-1-regular">
          {record.breadcrumb.join(' › ')}
        </span>
      </span>
    </>
  )
}

/*
 * 문서 검색. 검색 칸, 결과 목록, 키보드 이동은 adminds Command가 맡고, 이 파일은
 * 순위(filter)와 결과 줄(renderItem)만 넘긴다. Command는 열릴 때마다 새로 그려져
 * 닫으면 질의가 비워진다.
 */
export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const navigate = useNavigate()

  function go(entry: CommandEntry) {
    const record = RECORDS.get(entry.value)
    if (!record) return
    onOpenChange(false)
    navigate(record.to)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        size="lg"
        showClose={false}
        /*
         * self-start로 항상 화면 위쪽에 붙이되, 위 여백은 화면 크기로 가른다.
         * 데스크톱(mt-16)은 위 바 아래 적당히 뜬 자리가 검색창임을 알아보기 좋지만,
         * 모바일은 화면이 짧아 같은 여백이 입력 칸과 결과가 함께 보이는 공간을 깎는다.
         * 구르는 것은 Command의 결과 목록 하나다. 다이얼로그까지 구르면 막대가 둘 겹친다.
         */
        className="mt-0 flex max-w-xl flex-col gap-0 self-start overflow-hidden p-0 sm:mt-16"
      >
        <DialogTitle className="sr-only">문서 검색</DialogTitle>
        <Command
          entries={ENTRIES}
          filter={searchFilter}
          renderItem={(entry, query) => <SearchHitRow entry={entry} query={query} />}
          onSelect={go}
          placeholder="컴포넌트, 문서, 토큰 검색"
          emptyMessage="맞는 문서가 없어요"
          itemProps={{ className: 'items-start gap-2.5 py-2' }}
          className="min-h-0"
          listProps={{ className: 'min-h-0 flex-1' }}
        />
        {/* 키보드 안내는 키보드가 있는 넓은 화면에서만 보인다 */}
        <div className="text-muted-foreground hidden gap-3 border-t px-4 py-2 text-caption-1-regular md:flex">
          <span>↵ 이동</span>
          <span>↑↓ 선택</span>
          <span>esc 닫기</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
