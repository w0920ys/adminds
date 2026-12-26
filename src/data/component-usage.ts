/*
 * 컴포넌트 문서 Web 탭의 '가장 짧은 사용 예'. 받아 쓰는 쪽이 그대로 붙여 넣어
 * 동작하는 가장 작은 조합만 둔다. import 줄은 component-api.ts가 따로 보이므로
 * 여기에는 적지 않는다. 데이터가 필요한 컴포넌트는 그 데이터를 앞에 const로 둔다.
 *
 * Button과 Code Block은 registry.ts의 code에 손으로 쓴 사용 예가 있어 여기 없다.
 * component-usage.test.ts가 모든 컴포넌트에 사용 예가 있는지 지킨다.
 */
export const componentUsage: Record<string, string> = {
  'button-group': `<ButtonGroup>
  <Button variant="outline">이전</Button>
  <Button variant="outline">다음</Button>
</ButtonGroup>`,
  'context-menu': `<ContextMenu>
  <ContextMenuTrigger>여기를 우클릭해요</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>복제</ContextMenuItem>
    <ContextMenuItem destructive>삭제</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  'dropdown-menu': `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">더보기</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>복제</DropdownMenuItem>
    <DropdownMenuItem destructive>삭제</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  menubar: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>파일</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>새로 만들기</MenubarItem>
      <MenubarItem>내보내기</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
  toggle: `<Toggle aria-label="굵게">B</Toggle>`,
  'toggle-group': `<ToggleGroup type="single" defaultValue="list" aria-label="보기 방식">
  <ToggleGroupItem value="list">목록</ToggleGroupItem>
  <ToggleGroupItem value="grid">격자</ToggleGroupItem>
</ToggleGroup>`,
  calendar: `<Calendar mode="single" onSelect={(date) => console.log(date)} />`,
  checkbox: `<Checkbox aria-label="약관에 동의" />`,
  combobox: `const options = [
  { value: 'kim', label: '김하늘' },
  { value: 'lee', label: '이도윤' },
]

<Combobox options={options} placeholder="담당자 선택" />`,
  'date-picker': `<DatePicker placeholder="날짜 선택" onValueChange={(date) => console.log(date)} />`,
  field: `<Field>
  <FieldLabel>이름</FieldLabel>
  <FieldControl>
    <Input />
  </FieldControl>
  <FieldHelp>실명을 적어요.</FieldHelp>
</Field>`,
  'file-upload': `<FileUpload onFilesSelected={(files) => console.log(files)}>
  <FileUploadDropzone>파일을 끌어다 놓거나 눌러서 올려요</FileUploadDropzone>
</FileUpload>`,
  input: `<Input aria-label="이름" placeholder="이름" />`,
  'input-group': `<InputGroup>
  <InputGroupAddon>
    <InputGroupText>https://</InputGroupText>
  </InputGroupAddon>
  <InputGroupInput aria-label="주소" />
</InputGroup>`,
  'password-input': `<PasswordInput aria-label="비밀번호" />`,
  radio: `<RadioGroup defaultValue="all" aria-label="공개 범위">
  <RadioGroupItem value="all" aria-label="전체 공개" />
  <RadioGroupItem value="team" aria-label="팀 공개" />
</RadioGroup>`,
  select: `<Select defaultValue="active">
  <SelectTrigger aria-label="상태">
    <SelectValue placeholder="상태 선택" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="active">활성</SelectItem>
    <SelectItem value="paused">중지</SelectItem>
  </SelectContent>
</Select>`,
  slider: `<Slider defaultValue={[50]} max={100} step={1} aria-label="음량" />`,
  switch: `<Switch aria-label="알림 받기" />`,
  textarea: `<Textarea aria-label="메모" placeholder="메모" />`,
  'app-shell': `const nav = [
  { id: 'orders', label: '주문 관리' },
  { id: 'members', label: '회원 관리' },
]

<AppShell brand="adminds" nav={nav} activeId="orders">
  본문
</AppShell>`,
  breadcrumb: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/members">회원 관리</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>회원 상세</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  command: `const entries = [
  { value: 'orders', label: '주문 관리', group: '메뉴' },
  { value: 'members', label: '회원 관리', group: '메뉴' },
]

<Command entries={entries} onSelect={(entry) => console.log(entry.value)} />`,
  pagination: `<Pagination>
  <PaginationInfo>총 24개</PaginationInfo>
  <PaginationContent>
    <PaginationItem>
      <Button variant="outline" size="sm">이전</Button>
    </PaginationItem>
    <PaginationItem>
      <Button variant="outline" size="sm">다음</Button>
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
  steps: `<Steps>
  <Step state="complete">
    <StepIndicator />
    <StepLabel>정보 입력</StepLabel>
  </Step>
  <Step state="current">
    <StepIndicator />
    <StepLabel>확인</StepLabel>
  </Step>
</Steps>`,
  tabs: `<Tabs defaultValue="info">
  <TabsList>
    <TabsTrigger value="info">기본 정보</TabsTrigger>
    <TabsTrigger value="log">변경 기록</TabsTrigger>
  </TabsList>
  <TabsContent value="info">기본 정보</TabsContent>
  <TabsContent value="log">변경 기록</TabsContent>
</Tabs>`,
  accordion: `<Accordion type="single" collapsible>
  <AccordionItem value="refund">
    <AccordionTrigger>환불은 언제 되나요</AccordionTrigger>
    <AccordionContent>영업일 3일 안에 돼요.</AccordionContent>
  </AccordionItem>
</Accordion>`,
  avatar: `<Avatar>
  <AvatarImage src="/profile.png" alt="김하늘" />
  <AvatarFallback>김</AvatarFallback>
</Avatar>`,
  badge: `<Badge variant="success">활성</Badge>`,
  card: `<Card>
  <CardHeader>
    <CardTitle>결제 수단</CardTitle>
  </CardHeader>
  <CardContent>등록한 카드 2장</CardContent>
</Card>`,
  collapsible: `<Collapsible>
  <CollapsibleTrigger>자세히</CollapsibleTrigger>
  <CollapsibleContent>펼치면 보이는 내용</CollapsibleContent>
</Collapsible>`,
  'data-table': `type Member = { id: string; name: string }
const rows: Member[] = [{ id: '1', name: '김하늘' }]
const columns = [{ id: 'name', header: '이름', cell: (row: Member) => row.name }]

<DataTable label="회원 목록" columns={columns} rows={rows} getRowId={(row) => row.id} />`,
  'description-list': `<DescriptionList>
  <DescriptionItem>
    <DescriptionTerm>이메일</DescriptionTerm>
    <DescriptionDetail>sky@example.com</DescriptionDetail>
  </DescriptionItem>
</DescriptionList>`,
  item: `<Item>
  <ItemContent>
    <ItemTitle>김하늘</ItemTitle>
    <ItemDescription>운영 팀</ItemDescription>
  </ItemContent>
</Item>`,
  'metric-card': `<MetricCard label="이번 달 매출" value="1,280만원" deltaPct={12.5} />`,
  'page-header': `<PageHeader title="회원 관리" description="가입한 회원을 찾고 관리해요." actions={<Button>회원 추가</Button>} />`,
  resizable: `<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel defaultSize="40">목록</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="60">상세</ResizablePanel>
</ResizablePanelGroup>`,
  'scroll-area': `<ScrollArea className="h-48">
  긴 내용
</ScrollArea>`,
  separator: `<Separator />`,
  table: `<Table label="주문 목록">
  <TableHeader>
    <TableRow>
      <TableHead>주문 번호</TableHead>
      <TableHead numeric>금액</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>20261201-001</TableCell>
      <TableCell numeric>32,000원</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  'trend-badge': `<TrendBadge deltaPct={-3.2} />`,
  'chart-area': `const data = [
  { month: '10월', visits: 120 },
  { month: '11월', visits: 180 },
]
const config = { visits: { label: '방문', color: 'var(--chart-1)' } }

<ChartArea title="방문 추이" description="최근 2개월" data={data} config={config} categoryKey="month" />`,
  'chart-bar': `const data = [
  { month: '10월', orders: 40 },
  { month: '11월', orders: 56 },
]
const config = { orders: { label: '주문', color: 'var(--chart-1)' } }

<ChartBar title="주문 수" description="최근 2개월" data={data} config={config} categoryKey="month" />`,
  'chart-funnel': `const data = [
  { step: 'visit', count: 1000, fill: 'var(--color-visit)' },
  { step: 'signup', count: 240, fill: 'var(--color-signup)' },
  { step: 'paid', count: 60, fill: 'var(--color-paid)' },
]
const config = {
  visit: { label: '방문', color: 'var(--chart-seq-1)' },
  signup: { label: '가입', color: 'var(--chart-seq-2)' },
  paid: { label: '결제', color: 'var(--chart-seq-3)' },
}

<ChartFunnel title="가입 전환" description="이번 달" data={data} config={config} categoryKey="step" valueKey="count" />`,
  'chart-line': `const data = [
  { month: '10월', revenue: 900 },
  { month: '11월', revenue: 1280 },
]
const config = { revenue: { label: '매출', color: 'var(--chart-1)' } }

<ChartLine title="매출 추이" description="최근 2개월" data={data} config={config} categoryKey="month" />`,
  'chart-pie': `const data = [
  { plan: 'basic', members: 120, fill: 'var(--color-basic)' },
  { plan: 'pro', members: 48, fill: 'var(--color-pro)' },
]
const config = {
  basic: { label: '기본', color: 'var(--chart-1)' },
  pro: { label: '프로', color: 'var(--chart-2)' },
}

<ChartPie title="요금제 비율" description="이번 달" data={data} config={config} categoryKey="plan" valueKey="members" />`,
  'chart-radar': `const data = [
  { skill: '속도', score: 80 },
  { skill: '정확도', score: 65 },
  { skill: '친절', score: 90 },
]
const config = { score: { label: '점수', color: 'var(--chart-1)' } }

<ChartRadar title="상담 평가" description="이번 달" data={data} config={config} categoryKey="skill" />`,
  'chart-radial': `const data = [{ goal: 'sales', value: 72 }]
const config = { sales: { label: '목표 달성', color: 'var(--chart-1)' } }

<ChartRadial title="목표 달성률" description="이번 달" data={data} config={config} categoryKey="goal" valueKey="value" />`,
  alert: `<Alert variant="info">
  <Info aria-hidden />
  <AlertTitle>점검 안내</AlertTitle>
  <AlertDescription>오늘 밤 2시부터 30분 동안 점검해요.</AlertDescription>
  <AlertAction>
    <Button size="sm" variant="outline">자세히 보기</Button>
  </AlertAction>
</Alert>`,
  'alert-dialog': `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">삭제</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>회원 3명을 삭제할까요?</AlertDialogTitle>
      <AlertDialogDescription>삭제하면 되돌릴 수 없어요.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>취소</AlertDialogCancel>
      <AlertDialogAction variant="destructive">삭제</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  dialog: `<Dialog>
  <DialogTrigger asChild>
    <Button>회원 추가</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>회원 추가</DialogTitle>
      <DialogDescription>이름과 이메일을 적어요.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button>추가</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  'empty-state': `<EmptyState>
  <EmptyStateTitle>아직 회원이 없어요</EmptyStateTitle>
  <EmptyStateDescription>회원을 초대하면 이 목록에 보여요.</EmptyStateDescription>
  <EmptyStateAction>
    <Button>회원 초대</Button>
  </EmptyStateAction>
</EmptyState>`,
  popover: `<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">필터</Button>
  </PopoverTrigger>
  <PopoverContent>필터 조건</PopoverContent>
</Popover>`,
  progress: `<Progress value={60} aria-label="업로드 진행률" />`,
  sheet: `<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">상세 보기</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>회원 상세</SheetTitle>
      <SheetDescription>가입 정보와 결제 내역이에요.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
  skeleton: `<Skeleton shape="text" />`,
  spinner: `<Spinner />`,
  toast: `<ToastProvider>
  <Toast>
    <ToastTitle>저장했어요</ToastTitle>
    <ToastClose />
  </Toast>
  <ToastViewport />
</ToastProvider>`,
  tooltip: `<Tooltip>
  <TooltipTrigger asChild>
    <Button size="icon" aria-label="설정">S</Button>
  </TooltipTrigger>
  <TooltipContent>설정</TooltipContent>
</Tooltip>`,
}
