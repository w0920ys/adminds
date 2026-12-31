/*
 * 생성 파일이다. 손으로 고치지 않는다.
 * scripts/generate-component-api.ts가 src/components/ui의 실제 타입에서 읽어 만든다.
 * 컴포넌트를 고친 뒤 npm run generate:component-api(또는 npm run registry)로 다시 굽는다.
 */

export type ApiProp = { name: string; type: string; default?: string; description: string }

export type ComponentApi = {
  /** 이 파일의 컴포넌트를 모두 가져오는 import 한 줄 */
  importLine: string
  /** props 표에 올린 컴포넌트 */
  component: string
  props: ApiProp[]
  /** 나머지 속성이 따르는 타입. HTML 속성을 받지 않으면 없다 */
  rest?: string
  /** 부품별 prop 이름과 타입. Playground 코드에 고른 옵션을 넣을 때 쓴다 */
  parts: Record<string, Record<string, string>>
  /** 부품별 기본값. 고른 옵션이 기본값이면 코드에 적지 않는다 */
  defaults: Record<string, Record<string, string>>
}

export const componentApi: Record<string, ComponentApi> = {
  "button": {
    "importLine": "import { Button } from '@/components/ui/button'",
    "component": "Button",
    "props": [
      {
        "name": "variant",
        "type": "'link' | 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost'",
        "default": "'default'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg' | 'icon'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "default": "false",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'button'>",
    "parts": {
      "Button": {
        "variant": "'link' | 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost'",
        "size": "'default' | 'sm' | 'lg' | 'icon'",
        "asChild": "boolean"
      }
    },
    "defaults": {
      "Button": {
        "variant": "'default'",
        "size": "'default'",
        "asChild": "false"
      }
    }
  },
  "button-group": {
    "importLine": "import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '@/components/ui/button-group'",
    "component": "ButtonGroup",
    "props": [
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "default": "'horizontal'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "ButtonGroup": {
        "orientation": "'horizontal' | 'vertical'"
      },
      "ButtonGroupSeparator": {
        "orientation": "'horizontal' | 'vertical'",
        "decorative": "boolean"
      },
      "ButtonGroupText": {}
    },
    "defaults": {
      "ButtonGroup": {
        "orientation": "'horizontal'"
      },
      "ButtonGroupSeparator": {
        "orientation": "'vertical'"
      }
    }
  },
  "context-menu": {
    "importLine": "import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuLabel } from '@/components/ui/context-menu'",
    "component": "ContextMenu",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "modal",
        "type": "boolean",
        "description": "켜면 열린 동안 바깥과 상호작용할 수 없어요."
      }
    ],
    "parts": {
      "ContextMenu": {
        "open": "boolean",
        "dir": "'ltr' | 'rtl'",
        "modal": "boolean"
      },
      "ContextMenuTrigger": {
        "disabled": "boolean",
        "asChild": "boolean"
      },
      "ContextMenuContent": {
        "asChild": "boolean",
        "alignOffset": "number",
        "arrowPadding": "number",
        "avoidCollisions": "boolean",
        "sticky": "'partial' | 'always'",
        "hideWhenDetached": "boolean",
        "updatePositionStrategy": "'always' | 'optimized'",
        "loop": "boolean"
      },
      "ContextMenuItem": {
        "asChild": "boolean",
        "disabled": "boolean",
        "destructive": "boolean"
      },
      "ContextMenuSeparator": {
        "asChild": "boolean"
      },
      "ContextMenuLabel": {
        "asChild": "boolean"
      }
    },
    "defaults": {}
  },
  "dropdown-menu": {
    "importLine": "import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from '@/components/ui/dropdown-menu'",
    "component": "DropdownMenu",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "modal",
        "type": "boolean",
        "description": "켜면 열린 동안 바깥과 상호작용할 수 없어요."
      }
    ],
    "parts": {
      "DropdownMenu": {
        "dir": "'ltr' | 'rtl'",
        "open": "boolean",
        "defaultOpen": "boolean",
        "modal": "boolean"
      },
      "DropdownMenuTrigger": {
        "asChild": "boolean"
      },
      "DropdownMenuContent": {
        "asChild": "boolean",
        "side": "'top' | 'right' | 'bottom' | 'left'",
        "sideOffset": "number",
        "align": "'center' | 'start' | 'end'",
        "alignOffset": "number",
        "arrowPadding": "number",
        "avoidCollisions": "boolean",
        "sticky": "'partial' | 'always'",
        "hideWhenDetached": "boolean",
        "updatePositionStrategy": "'always' | 'optimized'",
        "loop": "boolean"
      },
      "DropdownMenuItem": {
        "asChild": "boolean",
        "disabled": "boolean",
        "destructive": "boolean"
      },
      "DropdownMenuSeparator": {
        "asChild": "boolean"
      },
      "DropdownMenuLabel": {
        "asChild": "boolean"
      }
    },
    "defaults": {
      "DropdownMenuContent": {
        "sideOffset": "4"
      }
    }
  },
  "menubar": {
    "importLine": "import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarCheckboxItem, MenubarSeparator } from '@/components/ui/menubar'",
    "component": "Menubar",
    "props": [
      {
        "name": "value",
        "type": "string",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "description": "처음 값이에요. 그 뒤로는 컴포넌트가 값을 쥐어요."
      },
      {
        "name": "onValueChange",
        "type": "((value: string) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      },
      {
        "name": "loop",
        "type": "boolean",
        "description": "켜면 키보드로 끝에서 처음으로 돌아가요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof MenubarPrimitive.Root>",
    "parts": {
      "Menubar": {
        "loop": "boolean",
        "dir": "'ltr' | 'rtl'",
        "asChild": "boolean"
      },
      "MenubarMenu": {},
      "MenubarTrigger": {
        "asChild": "boolean"
      },
      "MenubarContent": {
        "asChild": "boolean",
        "side": "'top' | 'right' | 'bottom' | 'left'",
        "sideOffset": "number",
        "align": "'center' | 'start' | 'end'",
        "alignOffset": "number",
        "arrowPadding": "number",
        "avoidCollisions": "boolean",
        "sticky": "'partial' | 'always'",
        "hideWhenDetached": "boolean",
        "updatePositionStrategy": "'always' | 'optimized'",
        "loop": "boolean"
      },
      "MenubarItem": {
        "asChild": "boolean",
        "disabled": "boolean",
        "destructive": "boolean"
      },
      "MenubarCheckboxItem": {
        "asChild": "boolean",
        "disabled": "boolean"
      },
      "MenubarSeparator": {
        "asChild": "boolean"
      }
    },
    "defaults": {
      "MenubarContent": {
        "sideOffset": "4",
        "align": "'start'"
      }
    }
  },
  "toggle": {
    "importLine": "import { Toggle } from '@/components/ui/toggle'",
    "component": "Toggle",
    "props": [
      {
        "name": "pressed",
        "type": "boolean",
        "description": "눌린 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultPressed",
        "type": "boolean",
        "description": "처음 눌린 상태예요."
      },
      {
        "name": "onPressedChange",
        "type": "((pressed: boolean) => void)",
        "description": "눌린 상태가 바뀔 때 새 상태를 받아요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "variant",
        "type": "'default' | 'outline'",
        "default": "'default'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof TogglePrimitive.Root>",
    "parts": {
      "Toggle": {
        "pressed": "boolean",
        "defaultPressed": "boolean",
        "asChild": "boolean",
        "variant": "'default' | 'outline'",
        "size": "'default' | 'sm' | 'lg'"
      }
    },
    "defaults": {
      "Toggle": {
        "variant": "'default'",
        "size": "'default'"
      }
    }
  },
  "toggle-group": {
    "importLine": "import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'",
    "component": "ToggleGroup",
    "props": [
      {
        "name": "type",
        "type": "'single' | 'multiple'",
        "description": "한 번에 하나만 열지(single), 여러 개를 열지(multiple) 정해요."
      },
      {
        "name": "value",
        "type": "string | string[]",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "defaultValue",
        "type": "string | string[]",
        "description": "처음 값이에요. 그 뒤로는 컴포넌트가 값을 쥐어요."
      },
      {
        "name": "onValueChange",
        "type": "((value: string) => void) | ((value: string[]) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "rovingFocus",
        "type": "boolean",
        "description": "켜면 화살표 키로 항목 사이를 옮겨 다녀요."
      },
      {
        "name": "loop",
        "type": "boolean",
        "description": "켜면 키보드로 끝에서 처음으로 돌아가요."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "variant",
        "type": "'default' | 'outline'",
        "default": "'default'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof ToggleGroupPrimitive.Root>",
    "parts": {
      "ToggleGroup": {
        "type": "'single' | 'multiple'",
        "disabled": "boolean",
        "rovingFocus": "boolean",
        "loop": "boolean",
        "orientation": "'horizontal' | 'vertical'",
        "dir": "'ltr' | 'rtl'",
        "asChild": "boolean",
        "variant": "'default' | 'outline'",
        "size": "'default' | 'sm' | 'lg'"
      },
      "ToggleGroupItem": {
        "asChild": "boolean",
        "variant": "'default' | 'outline'",
        "size": "'default' | 'sm' | 'lg'"
      }
    },
    "defaults": {
      "ToggleGroup": {
        "variant": "'default'",
        "size": "'default'"
      }
    }
  },
  "calendar": {
    "importLine": "import { Calendar } from '@/components/ui/calendar'",
    "component": "Calendar",
    "props": [
      {
        "name": "today",
        "type": "Date",
        "description": "오늘로 볼 날짜예요. 테스트나 시간대가 다른 화면에서 바꿔요."
      },
      {
        "name": "defaultMonth",
        "type": "Date",
        "description": "처음 보일 달이에요."
      },
      {
        "name": "isDateDisabled",
        "type": "((date: Date) => boolean)",
        "description": "고를 수 없는 날을 가리는 함수예요."
      },
      {
        "name": "disabledReason",
        "type": "string",
        "description": "고를 수 없는 날에 붙일 이유를 돌려주는 함수예요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      },
      {
        "name": "headerProps",
        "type": "React.HTMLAttributes<HTMLDivElement>",
        "description": "머리(달 이동 줄) 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "gridProps",
        "type": "React.HTMLAttributes<HTMLTableElement>",
        "description": "날짜 격자 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "mode",
        "type": "'single' | 'range'",
        "description": "하루를 고를지 기간을 고를지 정해요."
      },
      {
        "name": "selected",
        "type": "Date | CalendarRange",
        "description": "고른 날짜예요. 주면 바깥에서 쥐어요."
      },
      {
        "name": "onSelect",
        "type": "((date: Date) => void) | ((range: CalendarRange) => void)",
        "description": "날짜를 고를 때 새 날짜를 받아요."
      }
    ],
    "parts": {
      "Calendar": {
        "size": "'default' | 'sm' | 'lg'",
        "mode": "'single' | 'range'"
      }
    },
    "defaults": {}
  },
  "checkbox": {
    "importLine": "import { Checkbox } from '@/components/ui/checkbox'",
    "component": "Checkbox",
    "props": [
      {
        "name": "checked",
        "type": "CheckedState",
        "description": "체크 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultChecked",
        "type": "CheckedState",
        "description": "처음 체크 상태예요."
      },
      {
        "name": "required",
        "type": "boolean",
        "description": "켜면 값이 있어야 양식을 보낼 수 있어요."
      },
      {
        "name": "onCheckedChange",
        "type": "((checked: CheckedState) => void)",
        "description": "체크 상태가 바뀔 때 새 상태를 받아요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof CheckboxPrimitive.Root>",
    "parts": {
      "Checkbox": {
        "required": "boolean",
        "asChild": "boolean"
      }
    },
    "defaults": {}
  },
  "combobox": {
    "importLine": "import { Combobox } from '@/components/ui/combobox'",
    "component": "Combobox",
    "props": [
      {
        "name": "options",
        "type": "ComboboxOption[]",
        "description": "고를 수 있는 항목 배열이에요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "placeholder",
        "type": "string",
        "description": "값이 없을 때 보이는 안내 글이에요."
      },
      {
        "name": "searchPlaceholder",
        "type": "string",
        "description": "검색 칸이 비어 있을 때 보이는 안내 글이에요."
      },
      {
        "name": "emptyMessage",
        "type": "string",
        "description": "찾은 결과가 없을 때 보이는 글이에요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      },
      {
        "name": "valueProps",
        "type": "(Omit<DetailedHTMLProps<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, 'ref'> & { [key: `data-${string}`]: string; })",
        "description": "값 칸 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "multiple",
        "type": "boolean",
        "description": "켜면 여러 개를 고를 수 있어요."
      },
      {
        "name": "value",
        "type": "string | string[]",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "onValueChange",
        "type": "((value: string) => void) | ((value: string[]) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      }
    ],
    "rest": "React.HTMLAttributes<HTMLElement>",
    "parts": {
      "Combobox": {
        "size": "'default' | 'sm' | 'lg'",
        "disabled": "boolean",
        "multiple": "boolean"
      }
    },
    "defaults": {}
  },
  "date-picker": {
    "importLine": "import { DatePicker } from '@/components/ui/date-picker'",
    "component": "DatePicker",
    "props": [
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "placeholder",
        "type": "string",
        "description": "값이 없을 때 보이는 안내 글이에요."
      },
      {
        "name": "isDateDisabled",
        "type": "((date: Date) => boolean)",
        "description": "고를 수 없는 날을 가리는 함수예요."
      },
      {
        "name": "disabledReason",
        "type": "string",
        "description": "고를 수 없는 날에 붙일 이유를 돌려주는 함수예요."
      },
      {
        "name": "today",
        "type": "Date",
        "description": "오늘로 볼 날짜예요. 테스트나 시간대가 다른 화면에서 바꿔요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      },
      {
        "name": "valueProps",
        "type": "(Omit<DetailedHTMLProps<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, 'ref'> & { [key: `data-${string}`]: string; })",
        "description": "값 칸 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "layout",
        "type": "'single' | 'range'",
        "description": "라벨과 값을 놓는 방식이에요."
      },
      {
        "name": "value",
        "type": "Date | CalendarRange",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "defaultValue",
        "type": "Date | CalendarRange",
        "description": "처음 값이에요. 그 뒤로는 컴포넌트가 값을 쥐어요."
      },
      {
        "name": "onValueChange",
        "type": "((value: Date | undefined) => void) | ((value: CalendarRange) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      }
    ],
    "rest": "React.HTMLAttributes<HTMLElement>",
    "parts": {
      "DatePicker": {
        "size": "'default' | 'sm' | 'lg'",
        "disabled": "boolean",
        "layout": "'single' | 'range'"
      }
    },
    "defaults": {}
  },
  "field": {
    "importLine": "import { Field, FieldLabel, FieldControl, FieldHelp, FieldError } from '@/components/ui/field'",
    "component": "Field",
    "props": [
      {
        "name": "layout",
        "type": "'horizontal' | 'stacked'",
        "default": "'stacked'",
        "description": "라벨과 값을 놓는 방식이에요."
      },
      {
        "name": "state",
        "type": "'default' | 'disabled' | 'error'",
        "default": "'default'",
        "description": "입력 상태예요. 오류면 라벨과 오류 글을 오류 색으로 칠해요."
      },
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "Field": {
        "layout": "'horizontal' | 'stacked'",
        "state": "'default' | 'disabled' | 'error'"
      },
      "FieldLabel": {},
      "FieldControl": {},
      "FieldHelp": {},
      "FieldError": {}
    },
    "defaults": {
      "Field": {
        "layout": "'stacked'",
        "state": "'default'"
      }
    }
  },
  "file-upload": {
    "importLine": "import { FileUpload, FileUploadDropzone, FileUploadList, FileUploadItem } from '@/components/ui/file-upload'",
    "component": "FileUpload",
    "props": [
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "multiple",
        "type": "boolean",
        "default": "false",
        "description": "켜면 파일 여러 개를 한 번에 고를 수 있어요."
      },
      {
        "name": "accept",
        "type": "string",
        "description": "받을 파일 형식이에요. input의 accept와 같아요."
      },
      {
        "name": "onFilesSelected",
        "type": "((files: File[]) => void)",
        "description": "파일을 고르거나 끌어다 놓으면 그 파일 목록을 받아요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "FileUpload": {
        "disabled": "boolean",
        "multiple": "boolean"
      },
      "FileUploadDropzone": {
        "variant": "'button' | 'dropzone'"
      },
      "FileUploadList": {},
      "FileUploadItem": {
        "size": "number",
        "progress": "number"
      }
    },
    "defaults": {
      "FileUpload": {
        "disabled": "false",
        "multiple": "false"
      },
      "FileUploadDropzone": {
        "variant": "'dropzone'"
      }
    }
  },
  "input": {
    "importLine": "import { Input } from '@/components/ui/input'",
    "component": "Input",
    "props": [
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'input'>",
    "parts": {
      "Input": {
        "size": "'default' | 'sm' | 'lg'"
      }
    },
    "defaults": {
      "Input": {
        "size": "'default'"
      }
    }
  },
  "input-group": {
    "importLine": "import { InputGroup, InputGroupInput, InputGroupAddon, InputGroupText, InputGroupButton } from '@/components/ui/input-group'",
    "component": "InputGroup",
    "props": [
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "InputGroup": {
        "size": "'default' | 'sm' | 'lg'"
      },
      "InputGroupInput": {},
      "InputGroupAddon": {
        "align": "'inline-start' | 'inline-end'"
      },
      "InputGroupText": {},
      "InputGroupButton": {
        "variant": "'default' | 'outline' | 'ghost'",
        "size": "'sm' | 'xs' | 'icon-xs' | 'icon-sm'"
      }
    },
    "defaults": {
      "InputGroupAddon": {
        "align": "'inline-start'"
      },
      "InputGroupButton": {
        "variant": "'ghost'"
      }
    }
  },
  "password-input": {
    "importLine": "import { PasswordInput } from '@/components/ui/password-input'",
    "component": "PasswordInput",
    "props": [
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'input'>",
    "parts": {
      "PasswordInput": {
        "size": "'default' | 'sm' | 'lg'"
      }
    },
    "defaults": {}
  },
  "radio": {
    "importLine": "import { RadioGroup, RadioGroupItem } from '@/components/ui/radio'",
    "component": "RadioGroup",
    "props": [
      {
        "name": "name",
        "type": "string",
        "description": "양식으로 보낼 때 쓰는 이름이에요."
      },
      {
        "name": "form",
        "type": "string",
        "description": "바깥 양식(form)의 id예요."
      },
      {
        "name": "required",
        "type": "boolean",
        "description": "켜면 값이 있어야 양식을 보낼 수 있어요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "loop",
        "type": "boolean",
        "description": "켜면 키보드로 끝에서 처음으로 돌아가요."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "description": "처음 값이에요. 그 뒤로는 컴포넌트가 값을 쥐어요."
      },
      {
        "name": "value",
        "type": "string",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "onValueChange",
        "type": "((value: string) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof RadioGroupPrimitive.Root>",
    "parts": {
      "RadioGroup": {
        "required": "boolean",
        "disabled": "boolean",
        "dir": "'ltr' | 'rtl'",
        "orientation": "'horizontal' | 'vertical'",
        "loop": "boolean",
        "asChild": "boolean"
      },
      "RadioGroupItem": {
        "asChild": "boolean",
        "checked": "boolean",
        "required": "boolean"
      }
    },
    "defaults": {}
  },
  "select": {
    "importLine": "import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'",
    "component": "Select",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "name",
        "type": "string",
        "description": "양식으로 보낼 때 쓰는 이름이에요."
      },
      {
        "name": "autoComplete",
        "type": "string",
        "description": "브라우저 자동 완성 힌트예요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "required",
        "type": "boolean",
        "description": "켜면 값이 있어야 양식을 보낼 수 있어요."
      },
      {
        "name": "form",
        "type": "string",
        "description": "바깥 양식(form)의 id예요."
      },
      {
        "name": "value",
        "type": "string",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "description": "처음 값이에요. 그 뒤로는 컴포넌트가 값을 쥐어요."
      },
      {
        "name": "onValueChange",
        "type": "((value: string) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      }
    ],
    "parts": {
      "Select": {
        "open": "boolean",
        "defaultOpen": "boolean",
        "dir": "'ltr' | 'rtl'",
        "disabled": "boolean",
        "required": "boolean"
      },
      "SelectTrigger": {
        "asChild": "boolean",
        "size": "'default' | 'sm' | 'lg'"
      },
      "SelectValue": {
        "asChild": "boolean"
      },
      "SelectContent": {
        "position": "'item-aligned' | 'popper'",
        "asChild": "boolean",
        "side": "'top' | 'right' | 'bottom' | 'left'",
        "sideOffset": "number",
        "align": "'center' | 'start' | 'end'",
        "alignOffset": "number",
        "arrowPadding": "number",
        "avoidCollisions": "boolean",
        "sticky": "'partial' | 'always'",
        "hideWhenDetached": "boolean",
        "updatePositionStrategy": "'always' | 'optimized'"
      },
      "SelectItem": {
        "disabled": "boolean",
        "asChild": "boolean"
      }
    },
    "defaults": {
      "SelectTrigger": {
        "size": "'default'"
      },
      "SelectContent": {
        "position": "'popper'"
      }
    }
  },
  "slider": {
    "importLine": "import { Slider } from '@/components/ui/slider'",
    "component": "Slider",
    "props": [
      {
        "name": "form",
        "type": "string",
        "description": "바깥 양식(form)의 id예요."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "name",
        "type": "string",
        "description": "양식으로 보낼 때 쓰는 이름이에요."
      },
      {
        "name": "value",
        "type": "number[]",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "max",
        "type": "number",
        "description": "고를 수 있는 가장 큰 값이에요."
      },
      {
        "name": "min",
        "type": "number",
        "description": "고를 수 있는 가장 작은 값이에요."
      },
      {
        "name": "step",
        "type": "number",
        "description": "값이 한 번에 움직이는 간격이에요."
      },
      {
        "name": "onValueChange",
        "type": "((value: number[]) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      },
      {
        "name": "inverted",
        "type": "boolean",
        "description": "켜면 끝과 시작을 뒤집어 그려요."
      },
      {
        "name": "minStepsBetweenThumbs",
        "type": "number",
        "description": "두 손잡이 사이에 둘 최소 간격(step 수)이에요."
      },
      {
        "name": "onValueCommit",
        "type": "((value: number[]) => void)",
        "description": "끌기를 마쳐 값이 정해졌을 때 새 값을 받아요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "defaultValue",
        "type": "number[]",
        "description": "처음 값이에요. 그 뒤로는 컴포넌트가 값을 쥐어요."
      },
      {
        "name": "trackProps",
        "type": "(SliderTrackProps & RefAttributes<HTMLSpanElement> & { [dataAttr: `data-${string}`]: string; })",
        "description": "트랙 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "rangeProps",
        "type": "(SliderRangeProps & RefAttributes<HTMLSpanElement> & { [dataAttr: `data-${string}`]: string; })",
        "description": "채워진 구간 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "thumbProps",
        "type": "(SliderThumbProps & RefAttributes<HTMLSpanElement> & { [dataAttr: `data-${string}`]: string; })",
        "description": "손잡이 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof SliderPrimitive.Root>",
    "parts": {
      "Slider": {
        "orientation": "'horizontal' | 'vertical'",
        "dir": "'ltr' | 'rtl'",
        "asChild": "boolean",
        "disabled": "boolean",
        "max": "number",
        "min": "number",
        "step": "number",
        "inverted": "boolean",
        "minStepsBetweenThumbs": "number",
        "size": "'default' | 'sm'"
      }
    },
    "defaults": {
      "Slider": {
        "size": "'default'"
      }
    }
  },
  "switch": {
    "importLine": "import { Switch } from '@/components/ui/switch'",
    "component": "Switch",
    "props": [
      {
        "name": "checked",
        "type": "boolean",
        "description": "체크 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultChecked",
        "type": "boolean",
        "description": "처음 체크 상태예요."
      },
      {
        "name": "required",
        "type": "boolean",
        "description": "켜면 값이 있어야 양식을 보낼 수 있어요."
      },
      {
        "name": "onCheckedChange",
        "type": "((checked: boolean) => void)",
        "description": "체크 상태가 바뀔 때 새 상태를 받아요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "pending",
        "type": "boolean",
        "description": "켜면 바뀌는 중임을 보이고 누를 수 없게 해요."
      },
      {
        "name": "thumbProps",
        "type": "(SwitchThumbProps & RefAttributes<HTMLSpanElement> & { [dataAttr: `data-${string}`]: string; })",
        "description": "손잡이 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof SwitchPrimitive.Root>",
    "parts": {
      "Switch": {
        "checked": "boolean",
        "defaultChecked": "boolean",
        "required": "boolean",
        "asChild": "boolean",
        "pending": "boolean"
      }
    },
    "defaults": {}
  },
  "textarea": {
    "importLine": "import { Textarea } from '@/components/ui/textarea'",
    "component": "Textarea",
    "props": [
      {
        "name": "resize",
        "type": "'vertical' | 'none' | 'auto'",
        "default": "'vertical'",
        "description": "사용자가 높이를 끌어서 바꿀 수 있는지 정해요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'textarea'>",
    "parts": {
      "Textarea": {
        "resize": "'vertical' | 'none' | 'auto'"
      }
    },
    "defaults": {
      "Textarea": {
        "resize": "'vertical'"
      }
    }
  },
  "app-shell": {
    "importLine": "import { AppShell } from '@/components/ui/app-shell'",
    "component": "AppShell",
    "props": [
      {
        "name": "layout",
        "type": "'header' | 'sidebar'",
        "default": "'sidebar'",
        "description": "로고와 메뉴를 어디에 세울지 정해요. header는 위 바에 큰 갈래를 두고 오른쪽에 목차 자리를 둬요."
      },
      {
        "name": "brand",
        "type": "ReactNode",
        "description": "사이드바 맨 위에 놓일 로고나 서비스 이름이에요."
      },
      {
        "name": "nav",
        "type": "AppShellNavEntry[]",
        "description": "메뉴 항목과 묶음 배열이에요."
      },
      {
        "name": "navLabel",
        "type": "string",
        "description": "메뉴 목록의 이름이에요. 스크린리더가 읽고, header 배치에서는 메뉴 맨 위와 서랍 머리에도 보여요."
      },
      {
        "name": "topNav",
        "type": "AppShellTopNavItem[]",
        "description": "header 배치의 위 바에 놓이는 큰 갈래예요. 갈래마다 nav를 주면 좁은 화면 서랍이 그 메뉴를 미리 펼쳐요."
      },
      {
        "name": "activeTopId",
        "type": "string",
        "description": "지금 화면이 든 큰 갈래의 id예요."
      },
      {
        "name": "activeId",
        "type": "string",
        "description": "지금 화면에 해당하는 메뉴 항목 id예요."
      },
      {
        "name": "onNavigate",
        "type": "((id: string, href?: string | undefined) => void)",
        "description": "메뉴 항목을 누를 때 그 id를 받아요."
      },
      {
        "name": "openGroups",
        "type": "readonly string[]",
        "description": "펼친 메뉴 묶음 id 배열이에요. 주면 바깥에서 쥐어요."
      },
      {
        "name": "defaultOpenGroups",
        "type": "readonly string[]",
        "description": "처음 펼쳐 둘 메뉴 묶음 id 배열이에요."
      },
      {
        "name": "onOpenGroupsChange",
        "type": "((openGroups: string[]) => void)",
        "description": "메뉴 묶음을 접거나 펼 때 새 배열을 받아요."
      },
      {
        "name": "actions",
        "type": "ReactNode",
        "description": "오른쪽 끝에 놓일 동작이에요. 주요 동작은 하나만 둬요."
      },
      {
        "name": "aside",
        "type": "ReactNode",
        "description": "header 배치에서 본문 오른쪽에 붙는 칸이에요. 목차처럼 본문을 따라 읽는 길잡이를 두고, xl 이상에서만 보여요."
      },
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "parts": {
      "AppShell": {
        "layout": "'header' | 'sidebar'"
      }
    },
    "defaults": {
      "AppShell": {
        "layout": "'sidebar'"
      }
    }
  },
  "breadcrumb": {
    "importLine": "import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } from '@/components/ui/breadcrumb'",
    "component": "Breadcrumb",
    "props": [
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'nav'>",
    "parts": {
      "Breadcrumb": {},
      "BreadcrumbList": {},
      "BreadcrumbItem": {},
      "BreadcrumbLink": {
        "asChild": "boolean"
      },
      "BreadcrumbPage": {},
      "BreadcrumbSeparator": {},
      "BreadcrumbEllipsis": {}
    },
    "defaults": {
      "BreadcrumbLink": {
        "asChild": "false"
      }
    }
  },
  "command": {
    "importLine": "import { Command, CommandDialog } from '@/components/ui/command'",
    "component": "Command",
    "props": [
      {
        "name": "entries",
        "type": "CommandEntry[]",
        "description": "명령 목록에 보일 항목 배열이에요."
      },
      {
        "name": "placeholder",
        "type": "string",
        "default": "'검색'",
        "description": "값이 없을 때 보이는 안내 글이에요."
      },
      {
        "name": "emptyMessage",
        "type": "string",
        "default": "'일치하는 항목이 없습니다'",
        "description": "찾은 결과가 없을 때 보이는 글이에요."
      },
      {
        "name": "defaultQuery",
        "type": "string",
        "default": "''",
        "description": "처음 검색어예요."
      },
      {
        "name": "onSelect",
        "type": "((entry: CommandEntry) => void)",
        "description": "항목을 고를 때 그 항목을 받아요."
      },
      {
        "name": "filter",
        "type": "CommandFilter",
        "description": "항목을 거르는 규칙이에요. 비우면 이름과 keywords에 질의가 든 항목을 원래 순서로 남겨요. 돌려준 순서와 group이 그대로 화면의 순서와 묶음이 돼요."
      },
      {
        "name": "renderItem",
        "type": "((entry: CommandEntry, query: string) => ReactNode)",
        "description": "항목 한 줄의 내용이에요. 비우면 label만 그려요. 짚기, 누르기, 키보드 이동은 Command가 그대로 맡아요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      },
      {
        "name": "searchProps",
        "type": "CommandDivProps",
        "description": "검색 칸에 그대로 넘길 속성이에요."
      },
      {
        "name": "listProps",
        "type": "CommandDivProps",
        "description": "결과 목록 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "groupLabelProps",
        "type": "CommandDivProps",
        "description": "묶음 이름 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "itemProps",
        "type": "CommandDivProps",
        "description": "항목 요소에 그대로 넘길 속성이에요."
      }
    ],
    "parts": {
      "Command": {},
      "CommandDialog": {
        "open": "boolean"
      }
    },
    "defaults": {
      "Command": {
        "placeholder": "'검색'",
        "emptyMessage": "'일치하는 항목이 없습니다'",
        "defaultQuery": "''"
      }
    }
  },
  "pagination": {
    "importLine": "import { Pagination, PaginationContent, PaginationItem, PaginationInfo } from '@/components/ui/pagination'",
    "component": "Pagination",
    "props": [
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'nav'>",
    "parts": {
      "Pagination": {},
      "PaginationContent": {},
      "PaginationItem": {},
      "PaginationInfo": {}
    },
    "defaults": {}
  },
  "steps": {
    "importLine": "import { Steps, Step, StepIndicator, StepLabel, StepDescription } from '@/components/ui/steps'",
    "component": "Steps",
    "props": [
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "default": "'horizontal'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'ol'>",
    "parts": {
      "Steps": {
        "orientation": "'horizontal' | 'vertical'",
        "size": "'default' | 'sm' | 'lg'"
      },
      "Step": {
        "state": "'error' | 'pending' | 'current' | 'complete'"
      },
      "StepIndicator": {},
      "StepLabel": {},
      "StepDescription": {}
    },
    "defaults": {
      "Steps": {
        "orientation": "'horizontal'",
        "size": "'default'"
      },
      "Step": {
        "state": "'pending'"
      }
    }
  },
  "tabs": {
    "importLine": "import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'",
    "component": "Tabs",
    "props": [
      {
        "name": "value",
        "type": "string",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "description": "처음 값이에요. 그 뒤로는 컴포넌트가 값을 쥐어요."
      },
      {
        "name": "onValueChange",
        "type": "((value: string) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "activationMode",
        "type": "'manual' | 'automatic'",
        "description": "화살표 키로 옮길 때 바로 열지(automatic), Enter를 눌러야 열지(manual) 정해요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.HTMLAttributes<HTMLElement>",
    "parts": {
      "Tabs": {
        "orientation": "'horizontal' | 'vertical'",
        "dir": "'ltr' | 'rtl'",
        "activationMode": "'manual' | 'automatic'",
        "asChild": "boolean"
      },
      "TabsList": {
        "loop": "boolean",
        "asChild": "boolean",
        "variant": "'line' | 'enclosed'"
      },
      "TabsTrigger": {
        "asChild": "boolean",
        "variant": "'line' | 'enclosed'"
      },
      "TabsContent": {
        "asChild": "boolean"
      }
    },
    "defaults": {
      "TabsList": {
        "variant": "'line'"
      },
      "TabsTrigger": {
        "variant": "'line'"
      }
    }
  },
  "accordion": {
    "importLine": "import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'",
    "component": "Accordion",
    "props": [
      {
        "name": "type",
        "type": "'single' | 'multiple'",
        "description": "한 번에 하나만 열지(single), 여러 개를 열지(multiple) 정해요."
      },
      {
        "name": "value",
        "type": "string | string[]",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "defaultValue",
        "type": "string | string[]",
        "description": "처음 값이에요. 그 뒤로는 컴포넌트가 값을 쥐어요."
      },
      {
        "name": "onValueChange",
        "type": "((value: string) => void) | ((value: string[]) => void)",
        "description": "값이 바뀔 때 새 값을 받아요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.HTMLAttributes<HTMLElement>",
    "parts": {
      "Accordion": {
        "type": "'single' | 'multiple'",
        "disabled": "boolean",
        "orientation": "'horizontal' | 'vertical'",
        "dir": "'ltr' | 'rtl'",
        "asChild": "boolean"
      },
      "AccordionItem": {
        "disabled": "boolean",
        "asChild": "boolean",
        "variant": "'bordered' | 'plain'"
      },
      "AccordionTrigger": {
        "asChild": "boolean"
      },
      "AccordionContent": {
        "asChild": "boolean"
      }
    },
    "defaults": {
      "AccordionItem": {
        "variant": "'plain'"
      }
    }
  },
  "avatar": {
    "importLine": "import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'",
    "component": "Avatar",
    "props": [
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof AvatarPrimitive.Root>",
    "parts": {
      "Avatar": {
        "asChild": "boolean",
        "size": "'default' | 'sm' | 'lg'"
      },
      "AvatarImage": {
        "asChild": "boolean"
      },
      "AvatarFallback": {
        "delayMs": "number",
        "asChild": "boolean"
      }
    },
    "defaults": {
      "Avatar": {
        "size": "'default'"
      }
    }
  },
  "badge": {
    "importLine": "import { Badge } from '@/components/ui/badge'",
    "component": "Badge",
    "props": [
      {
        "name": "variant",
        "type": "'destructive' | 'neutral' | 'info' | 'success' | 'warning'",
        "default": "'neutral'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'span'>",
    "parts": {
      "Badge": {
        "variant": "'destructive' | 'neutral' | 'info' | 'success' | 'warning'"
      }
    },
    "defaults": {
      "Badge": {
        "variant": "'neutral'"
      }
    }
  },
  "card": {
    "importLine": "import { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter } from '@/components/ui/card'",
    "component": "Card",
    "props": [
      {
        "name": "variant",
        "type": "'outlined' | 'elevated' | 'surface'",
        "default": "'outlined'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "padding",
        "type": "'default' | 'none'",
        "default": "'default'",
        "description": "안쪽 여백을 둘지 정해요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "Card": {
        "variant": "'outlined' | 'elevated' | 'surface'",
        "padding": "'default' | 'none'"
      },
      "CardHeader": {},
      "CardTitle": {},
      "CardDescription": {},
      "CardAction": {},
      "CardContent": {},
      "CardFooter": {}
    },
    "defaults": {
      "Card": {
        "variant": "'outlined'",
        "padding": "'default'"
      }
    }
  },
  "code-block": {
    "importLine": "import { CodeBlock } from '@/components/ui/code-block'",
    "component": "CodeBlock",
    "props": [
      {
        "name": "code",
        "type": "string",
        "description": "보이고 그대로 복사되는 글이에요. 여러 줄이면 줄바꿈 문자로 이어요."
      },
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "wrap",
        "type": "boolean",
        "default": "false",
        "description": "켜면 상자보다 긴 줄을 꺾어요. 끄면 가로로 굴려요."
      },
      {
        "name": "copyLabel",
        "type": "string",
        "description": "복사 버튼의 접근성 이름이에요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "CodeBlock": {
        "wrap": "boolean"
      }
    },
    "defaults": {
      "CodeBlock": {
        "wrap": "false"
      }
    }
  },
  "collapsible": {
    "importLine": "import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible'",
    "component": "Collapsible",
    "props": [
      {
        "name": "defaultOpen",
        "type": "boolean",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.HTMLAttributes<HTMLElement>",
    "parts": {
      "Collapsible": {
        "defaultOpen": "boolean",
        "open": "boolean",
        "disabled": "boolean",
        "asChild": "boolean"
      },
      "CollapsibleTrigger": {
        "asChild": "boolean"
      },
      "CollapsibleContent": {
        "asChild": "boolean"
      }
    },
    "defaults": {}
  },
  "data-table": {
    "importLine": "import { DataTable } from '@/components/ui/data-table'",
    "component": "DataTable",
    "props": [
      {
        "name": "columns",
        "type": "readonly DataTableColumn<T>[]",
        "description": "열 정의 배열이에요. 열마다 머리 이름, 칸 그리는 법, 정렬 값을 정해요."
      },
      {
        "name": "rows",
        "type": "readonly T[]",
        "description": "표에 보일 행 배열이에요."
      },
      {
        "name": "getRowId",
        "type": "(row: T) => string",
        "description": "행마다 바뀌지 않는 id를 돌려주는 함수예요. 선택과 정렬이 이 id로 행을 기억해요."
      },
      {
        "name": "density",
        "type": "'default' | 'compact'",
        "default": "'default'",
        "description": "행 높이 밀도예요. 한 화면에 많은 행을 보일 때 compact를 써요."
      },
      {
        "name": "selectable",
        "type": "boolean",
        "default": "false",
        "description": "켜면 행마다 Checkbox를 두어 고를 수 있어요."
      },
      {
        "name": "perPage",
        "type": "number",
        "default": "10",
        "description": "한 페이지에 보일 행 수예요."
      },
      {
        "name": "state",
        "type": "'default' | 'error' | 'loading' | 'empty'",
        "default": "'default'",
        "description": "표 전체 상태예요. 불러오는 중, 비어 있음, 오류 가운데 하나를 보여요."
      },
      {
        "name": "emptyContent",
        "type": "ReactNode",
        "description": "행이 하나도 없을 때 표 자리에 보일 내용이에요."
      },
      {
        "name": "errorContent",
        "type": "ReactNode",
        "description": "불러오지 못했을 때 표 자리에 보일 내용이에요."
      },
      {
        "name": "onRetry",
        "type": "(() => void)",
        "description": "불러오지 못했을 때 다시 시도 버튼이 부르는 함수예요."
      },
      {
        "name": "unit",
        "type": "string",
        "default": "'건'",
        "description": "개수 뒤에 붙는 단위예요."
      },
      {
        "name": "toolbar",
        "type": "((context: { selectedCount: number; clearSelection: () => void; }) => ReactNode)",
        "description": "행을 고르면 표 위에 나타나는 대량 작업 줄을 그리는 함수예요."
      },
      {
        "name": "sort",
        "type": "SortState",
        "description": "지금 정렬 열과 방향이에요. 주면 바깥에서 쥐어요."
      },
      {
        "name": "onSortChange",
        "type": "((sort: SortState) => void)",
        "description": "정렬이 바뀔 때 새 정렬을 받아요."
      },
      {
        "name": "page",
        "type": "number",
        "description": "지금 페이지예요. 주면 바깥에서 쥐어요."
      },
      {
        "name": "onPageChange",
        "type": "((page: number) => void)",
        "description": "페이지가 바뀔 때 새 페이지를 받아요."
      },
      {
        "name": "selected",
        "type": "ReadonlySet<string>",
        "description": "고른 행 id 목록이에요. 주면 바깥에서 쥐어요."
      },
      {
        "name": "onSelectedChange",
        "type": "((selected: Set<string>) => void)",
        "description": "고른 행이 바뀔 때 새 id 목록을 받아요."
      },
      {
        "name": "label",
        "type": "string",
        "description": "표의 접근성 이름이에요. 가로로 구르는 영역의 이름으로도 읽혀요."
      }
    ],
    "parts": {
      "DataTable": {
        "density": "'default' | 'compact'",
        "selectable": "boolean",
        "perPage": "number",
        "state": "'default' | 'error' | 'loading' | 'empty'",
        "page": "number"
      }
    },
    "defaults": {
      "DataTable": {
        "density": "'default'",
        "selectable": "false",
        "perPage": "10",
        "state": "'default'",
        "unit": "'건'"
      }
    }
  },
  "description-list": {
    "importLine": "import { DescriptionList, DescriptionItem, DescriptionTerm, DescriptionDetail } from '@/components/ui/description-list'",
    "component": "DescriptionList",
    "props": [
      {
        "name": "columns",
        "type": "'one' | 'two' | 'three'",
        "default": "'one'",
        "description": "항목을 몇 열로 늘어놓을지 정해요."
      },
      {
        "name": "layout",
        "type": "'horizontal' | 'stacked'",
        "default": "'stacked'",
        "description": "라벨과 값을 놓는 방식이에요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'dl'>",
    "parts": {
      "DescriptionList": {
        "columns": "'one' | 'two' | 'three'",
        "layout": "'horizontal' | 'stacked'"
      },
      "DescriptionItem": {},
      "DescriptionTerm": {},
      "DescriptionDetail": {}
    },
    "defaults": {
      "DescriptionList": {
        "columns": "'one'",
        "layout": "'stacked'"
      }
    }
  },
  "item": {
    "importLine": "import { Item, ItemGroup, ItemSeparator, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemHeader, ItemFooter } from '@/components/ui/item'",
    "component": "Item",
    "props": [
      {
        "name": "variant",
        "type": "'default' | 'outline' | 'muted'",
        "default": "'default'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm' | 'xs'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "default": "false",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "Item": {
        "variant": "'default' | 'outline' | 'muted'",
        "size": "'default' | 'sm' | 'xs'",
        "asChild": "boolean"
      },
      "ItemGroup": {},
      "ItemSeparator": {
        "orientation": "'horizontal' | 'vertical'",
        "decorative": "boolean"
      },
      "ItemMedia": {
        "variant": "'image' | 'default' | 'icon' | 'avatar'"
      },
      "ItemContent": {},
      "ItemTitle": {},
      "ItemDescription": {},
      "ItemActions": {},
      "ItemHeader": {},
      "ItemFooter": {}
    },
    "defaults": {
      "Item": {
        "variant": "'default'",
        "size": "'default'",
        "asChild": "false"
      },
      "ItemMedia": {
        "variant": "'default'"
      }
    }
  },
  "metric-card": {
    "importLine": "import { MetricCard } from '@/components/ui/metric-card'",
    "component": "MetricCard",
    "props": [
      {
        "name": "label",
        "type": "string",
        "description": "지표 이름이에요."
      },
      {
        "name": "value",
        "type": "string",
        "description": "크게 보일 값이에요. 단위와 쉼표를 붙인 글로 줘요."
      },
      {
        "name": "deltaPct",
        "type": "number",
        "description": "앞 기간과 견준 변화율(퍼센트)이에요."
      },
      {
        "name": "higherIsBetter",
        "type": "boolean",
        "default": "true",
        "description": "값이 오를 때 좋은 지표인지 정해요. 끄면 내려갈 때를 좋은 쪽 색으로 칠해요."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "값 아래에 붙는 짧은 도움말이에요."
      },
      {
        "name": "variant",
        "type": "'outlined' | 'elevated' | 'surface'",
        "default": "'surface'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      }
    ],
    "parts": {
      "MetricCard": {
        "deltaPct": "number",
        "higherIsBetter": "boolean",
        "variant": "'outlined' | 'elevated' | 'surface'"
      }
    },
    "defaults": {
      "MetricCard": {
        "higherIsBetter": "true",
        "variant": "'surface'"
      }
    }
  },
  "page-header": {
    "importLine": "import { PageHeader } from '@/components/ui/page-header'",
    "component": "PageHeader",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "description",
        "type": "string",
        "description": "제목 아래 한두 문장 설명이에요."
      },
      {
        "name": "actions",
        "type": "ReactNode",
        "description": "오른쪽 끝에 놓일 동작이에요. 주요 동작은 하나만 둬요."
      }
    ],
    "parts": {
      "PageHeader": {}
    },
    "defaults": {}
  },
  "resizable": {
    "importLine": "import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable'",
    "component": "ResizablePanelGroup",
    "props": [
      {
        "name": "defaultLayout",
        "type": "Layout",
        "description": "처음 패널 크기 배열(퍼센트)이에요."
      },
      {
        "name": "disableCursor",
        "type": "boolean",
        "description": "켜면 끄는 동안 커서 모양을 바꾸지 않아요."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "켜면 누르거나 고를 수 없어요."
      },
      {
        "name": "elementRef",
        "type": "Ref<HTMLDivElement | null>",
        "description": "그룹 요소의 ref예요."
      },
      {
        "name": "groupRef",
        "type": "Ref<GroupImperativeHandle | null>",
        "description": "그룹을 바깥에서 다루는 ref예요. 크기를 직접 바꿀 때 써요."
      },
      {
        "name": "onLayoutChange",
        "type": "((layout: Layout) => void | undefined)",
        "description": "끄는 동안 패널 크기가 바뀔 때마다 새 배열을 받아요."
      },
      {
        "name": "onLayoutChanged",
        "type": "((layout: Layout, meta: LayoutChangedMeta) => void)",
        "description": "끌기를 마쳐 패널 크기가 정해졌을 때 새 배열을 받아요."
      },
      {
        "name": "resizeTargetMinimumSize",
        "type": "{ coarse: number; fine: number; }",
        "description": "손잡이를 잡을 수 있는 최소 영역 크기예요."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "default": "'horizontal'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof Group>",
    "parts": {
      "ResizablePanelGroup": {
        "disableCursor": "boolean",
        "disabled": "boolean",
        "orientation": "'horizontal' | 'vertical'"
      },
      "ResizablePanel": {
        "collapsible": "boolean",
        "disabled": "boolean",
        "groupResizeBehavior": "'preserve-relative-size' | 'preserve-pixel-size'"
      },
      "ResizableHandle": {
        "disabled": "boolean",
        "disableDoubleClick": "boolean",
        "withHandle": "boolean"
      }
    },
    "defaults": {
      "ResizablePanelGroup": {
        "orientation": "'horizontal'"
      }
    }
  },
  "scroll-area": {
    "importLine": "import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'",
    "component": "ScrollArea",
    "props": [
      {
        "name": "type",
        "type": "'auto' | 'always' | 'scroll' | 'hover'",
        "default": "'hover'",
        "description": "스크롤바를 언제 보일지 정해요."
      },
      {
        "name": "dir",
        "type": "'ltr' | 'rtl'",
        "description": "글 방향이에요. 오른쪽에서 왼쪽으로 쓰는 언어에서 rtl을 줘요."
      },
      {
        "name": "scrollHideDelay",
        "type": "number",
        "description": "스크롤을 멈춘 뒤 스크롤바를 숨기기까지 기다리는 시간이에요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical' | 'both'",
        "default": "'vertical'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof ScrollAreaPrimitive.Root>",
    "parts": {
      "ScrollArea": {
        "type": "'auto' | 'always' | 'scroll' | 'hover'",
        "dir": "'ltr' | 'rtl'",
        "scrollHideDelay": "number",
        "asChild": "boolean",
        "orientation": "'horizontal' | 'vertical' | 'both'"
      },
      "ScrollBar": {
        "orientation": "'horizontal' | 'vertical'",
        "asChild": "boolean"
      }
    },
    "defaults": {
      "ScrollArea": {
        "type": "'hover'",
        "orientation": "'vertical'"
      },
      "ScrollBar": {
        "orientation": "'vertical'"
      }
    }
  },
  "separator": {
    "importLine": "import { Separator } from '@/components/ui/separator'",
    "component": "Separator",
    "props": [
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "default": "'horizontal'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "decorative",
        "type": "boolean",
        "default": "true",
        "description": "켜면 화면 읽기 프로그램이 이 선을 건너뛰어요. 뜻 없이 모양만 가를 때 켜요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "Separator": {
        "orientation": "'horizontal' | 'vertical'",
        "decorative": "boolean"
      }
    },
    "defaults": {
      "Separator": {
        "orientation": "'horizontal'",
        "decorative": "true"
      }
    }
  },
  "table": {
    "importLine": "import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'",
    "component": "Table",
    "props": [
      {
        "name": "density",
        "type": "'default' | 'compact'",
        "default": "'default'",
        "description": "행 높이 밀도예요. 한 화면에 많은 행을 보일 때 compact를 써요."
      },
      {
        "name": "label",
        "type": "string",
        "description": "표의 접근성 이름이에요. 가로로 구르는 영역의 이름으로도 읽혀요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'table'>",
    "parts": {
      "Table": {
        "density": "'default' | 'compact'"
      },
      "TableHeader": {},
      "TableBody": {},
      "TableRow": {
        "selected": "boolean"
      },
      "TableHead": {
        "numeric": "boolean",
        "sticky": "boolean | 'start' | 'end'",
        "sortable": "boolean"
      },
      "TableCell": {
        "numeric": "boolean",
        "sticky": "boolean | 'start' | 'end'"
      }
    },
    "defaults": {
      "Table": {
        "density": "'default'"
      },
      "TableHead": {
        "sortDirection": "false"
      }
    }
  },
  "trend-badge": {
    "importLine": "import { TrendBadge } from '@/components/ui/trend-badge'",
    "component": "TrendBadge",
    "props": [
      {
        "name": "deltaPct",
        "type": "number",
        "description": "앞 기간과 견준 변화율(퍼센트)이에요."
      },
      {
        "name": "higherIsBetter",
        "type": "boolean",
        "default": "true",
        "description": "값이 오를 때 좋은 지표인지 정해요. 끄면 내려갈 때를 좋은 쪽 색으로 칠해요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요."
      }
    ],
    "parts": {
      "TrendBadge": {
        "deltaPct": "number",
        "higherIsBetter": "boolean"
      }
    },
    "defaults": {
      "TrendBadge": {
        "higherIsBetter": "true"
      }
    }
  },
  "chart-area": {
    "importLine": "import { ChartArea } from '@/components/ui/chart-area'",
    "component": "ChartArea",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "description",
        "type": "string",
        "description": "제목 아래 한두 문장 설명이에요."
      },
      {
        "name": "data",
        "type": "Record<string, string | number>[]",
        "description": "그릴 데이터 배열이에요."
      },
      {
        "name": "config",
        "type": "ChartConfig",
        "description": "계열마다 이름과 색을 정하는 설정이에요."
      },
      {
        "name": "categoryKey",
        "type": "string",
        "description": "가로축 이름이나 조각 이름으로 쓸 데이터 키예요."
      },
      {
        "name": "stacked",
        "type": "boolean",
        "default": "false",
        "description": "켜면 계열을 위로 쌓아 합계를 보여요."
      },
      {
        "name": "gradient",
        "type": "boolean",
        "default": "false",
        "description": "켜면 면을 아래로 갈수록 옅게 칠해요."
      },
      {
        "name": "showLegend",
        "type": "boolean",
        "description": "켜면 계열 이름과 색을 범례로 보여요."
      }
    ],
    "parts": {
      "ChartArea": {
        "stacked": "boolean",
        "gradient": "boolean",
        "showLegend": "boolean"
      }
    },
    "defaults": {
      "ChartArea": {
        "stacked": "false",
        "gradient": "false"
      }
    }
  },
  "chart-bar": {
    "importLine": "import { ChartBar } from '@/components/ui/chart-bar'",
    "component": "ChartBar",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "description",
        "type": "string",
        "description": "제목 아래 한두 문장 설명이에요."
      },
      {
        "name": "data",
        "type": "Record<string, string | number>[]",
        "description": "그릴 데이터 배열이에요."
      },
      {
        "name": "config",
        "type": "ChartConfig",
        "description": "계열마다 이름과 색을 정하는 설정이에요."
      },
      {
        "name": "categoryKey",
        "type": "string",
        "description": "가로축 이름이나 조각 이름으로 쓸 데이터 키예요."
      },
      {
        "name": "orientation",
        "type": "'columns' | 'bars'",
        "default": "'columns'",
        "description": "항목을 가로로 늘어놓을지 세로로 쌓을지 정해요."
      },
      {
        "name": "stacked",
        "type": "boolean",
        "default": "false",
        "description": "켜면 계열을 위로 쌓아 합계를 보여요."
      },
      {
        "name": "showLegend",
        "type": "boolean",
        "description": "켜면 계열 이름과 색을 범례로 보여요."
      }
    ],
    "parts": {
      "ChartBar": {
        "orientation": "'columns' | 'bars'",
        "stacked": "boolean",
        "showLegend": "boolean"
      }
    },
    "defaults": {
      "ChartBar": {
        "orientation": "'columns'",
        "stacked": "false"
      }
    }
  },
  "chart-funnel": {
    "importLine": "import { ChartFunnel } from '@/components/ui/chart-funnel'",
    "component": "ChartFunnel",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "description",
        "type": "string",
        "description": "제목 아래 한두 문장 설명이에요."
      },
      {
        "name": "data",
        "type": "ChartFunnelDatum[]",
        "description": "그릴 데이터 배열이에요."
      },
      {
        "name": "config",
        "type": "ChartConfig",
        "description": "계열마다 이름과 색을 정하는 설정이에요."
      },
      {
        "name": "categoryKey",
        "type": "string",
        "description": "가로축 이름이나 조각 이름으로 쓸 데이터 키예요."
      },
      {
        "name": "valueKey",
        "type": "string",
        "description": "값으로 쓸 데이터 키예요."
      },
      {
        "name": "valueFormatter",
        "type": "((v: number) => string)",
        "default": "(v: number) => String(v)",
        "description": "값을 글자로 바꾸는 함수예요. 단위나 천 단위 쉼표를 붙여요."
      }
    ],
    "parts": {
      "ChartFunnel": {}
    },
    "defaults": {
      "ChartFunnel": {
        "valueFormatter": "(v: number) => String(v)"
      }
    }
  },
  "chart-line": {
    "importLine": "import { ChartLine } from '@/components/ui/chart-line'",
    "component": "ChartLine",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "description",
        "type": "string",
        "description": "제목 아래 한두 문장 설명이에요."
      },
      {
        "name": "data",
        "type": "Record<string, string | number>[]",
        "description": "그릴 데이터 배열이에요."
      },
      {
        "name": "config",
        "type": "ChartConfig",
        "description": "계열마다 이름과 색을 정하는 설정이에요."
      },
      {
        "name": "categoryKey",
        "type": "string",
        "description": "가로축 이름이나 조각 이름으로 쓸 데이터 키예요."
      },
      {
        "name": "curveType",
        "type": "'step' | 'monotone'",
        "default": "'monotone'",
        "description": "선을 잇는 방식이에요. 직선으로 꺾을지 부드럽게 이을지 정해요."
      },
      {
        "name": "showDots",
        "type": "boolean",
        "default": "false",
        "description": "켜면 값마다 점을 찍어요."
      },
      {
        "name": "showLegend",
        "type": "boolean",
        "description": "켜면 계열 이름과 색을 범례로 보여요."
      }
    ],
    "parts": {
      "ChartLine": {
        "curveType": "'step' | 'monotone'",
        "showDots": "boolean",
        "showLegend": "boolean"
      }
    },
    "defaults": {
      "ChartLine": {
        "curveType": "'monotone'",
        "showDots": "false"
      }
    }
  },
  "chart-pie": {
    "importLine": "import { ChartPie } from '@/components/ui/chart-pie'",
    "component": "ChartPie",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "description",
        "type": "string",
        "description": "제목 아래 한두 문장 설명이에요."
      },
      {
        "name": "data",
        "type": "ChartPieDatum[]",
        "description": "그릴 데이터 배열이에요."
      },
      {
        "name": "config",
        "type": "ChartConfig",
        "description": "계열마다 이름과 색을 정하는 설정이에요."
      },
      {
        "name": "categoryKey",
        "type": "string",
        "description": "가로축 이름이나 조각 이름으로 쓸 데이터 키예요."
      },
      {
        "name": "valueKey",
        "type": "string",
        "description": "값으로 쓸 데이터 키예요."
      },
      {
        "name": "variant",
        "type": "'pie' | 'donut'",
        "default": "'pie'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "showLegend",
        "type": "boolean",
        "default": "false",
        "description": "켜면 계열 이름과 색을 범례로 보여요."
      }
    ],
    "parts": {
      "ChartPie": {
        "variant": "'pie' | 'donut'",
        "showLegend": "boolean"
      }
    },
    "defaults": {
      "ChartPie": {
        "variant": "'pie'",
        "showLegend": "false"
      }
    }
  },
  "chart-radar": {
    "importLine": "import { ChartRadar } from '@/components/ui/chart-radar'",
    "component": "ChartRadar",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "description",
        "type": "string",
        "description": "제목 아래 한두 문장 설명이에요."
      },
      {
        "name": "data",
        "type": "Record<string, string | number>[]",
        "description": "그릴 데이터 배열이에요."
      },
      {
        "name": "config",
        "type": "ChartConfig",
        "description": "계열마다 이름과 색을 정하는 설정이에요."
      },
      {
        "name": "categoryKey",
        "type": "string",
        "description": "가로축 이름이나 조각 이름으로 쓸 데이터 키예요."
      },
      {
        "name": "gridType",
        "type": "'circle' | 'polygon'",
        "default": "'polygon'",
        "description": "배경 격자 모양이에요."
      },
      {
        "name": "showLegend",
        "type": "boolean",
        "default": "false",
        "description": "켜면 계열 이름과 색을 범례로 보여요."
      }
    ],
    "parts": {
      "ChartRadar": {
        "gridType": "'circle' | 'polygon'",
        "showLegend": "boolean"
      }
    },
    "defaults": {
      "ChartRadar": {
        "gridType": "'polygon'",
        "showLegend": "false"
      }
    }
  },
  "chart-radial": {
    "importLine": "import { ChartRadial } from '@/components/ui/chart-radial'",
    "component": "ChartRadial",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "제목이에요."
      },
      {
        "name": "description",
        "type": "string",
        "description": "제목 아래 한두 문장 설명이에요."
      },
      {
        "name": "data",
        "type": "Record<string, string | number>[]",
        "description": "그릴 데이터 배열이에요."
      },
      {
        "name": "config",
        "type": "ChartConfig",
        "description": "계열마다 이름과 색을 정하는 설정이에요."
      },
      {
        "name": "categoryKey",
        "type": "string",
        "description": "가로축 이름이나 조각 이름으로 쓸 데이터 키예요."
      },
      {
        "name": "valueKey",
        "type": "string",
        "description": "값으로 쓸 데이터 키예요."
      },
      {
        "name": "percentMax",
        "type": "number",
        "default": "100",
        "description": "100퍼센트로 볼 기준 값이에요."
      },
      {
        "name": "showLabel",
        "type": "boolean",
        "default": "false",
        "description": "켜면 가운데에 합계나 값을 글자로 보여요."
      },
      {
        "name": "showLegend",
        "type": "boolean",
        "default": "false",
        "description": "켜면 계열 이름과 색을 범례로 보여요."
      },
      {
        "name": "totalLabel",
        "type": "string",
        "description": "가운데 합계 아래에 붙는 이름이에요."
      }
    ],
    "parts": {
      "ChartRadial": {
        "percentMax": "number",
        "showLabel": "boolean",
        "showLegend": "boolean"
      }
    },
    "defaults": {
      "ChartRadial": {
        "percentMax": "100",
        "showLabel": "false",
        "showLegend": "false"
      }
    }
  },
  "alert": {
    "importLine": "import { Alert, AlertTitle, AlertDescription, AlertAction } from '@/components/ui/alert'",
    "component": "Alert",
    "props": [
      {
        "name": "variant",
        "type": "'destructive' | 'info' | 'success' | 'warning'",
        "default": "'info'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "live",
        "type": "'off' | 'assertive' | 'polite'",
        "default": "'off'",
        "description": "내용이 바뀔 때 화면 읽기 프로그램이 알릴지 정해요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "Alert": {
        "variant": "'destructive' | 'info' | 'success' | 'warning'",
        "live": "'off' | 'assertive' | 'polite'"
      },
      "AlertTitle": {},
      "AlertDescription": {},
      "AlertAction": {}
    },
    "defaults": {
      "Alert": {
        "variant": "'info'",
        "live": "'off'"
      }
    }
  },
  "alert-dialog": {
    "importLine": "import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog'",
    "component": "AlertDialog",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      }
    ],
    "parts": {
      "AlertDialog": {
        "defaultOpen": "boolean",
        "open": "boolean"
      },
      "AlertDialogTrigger": {
        "asChild": "boolean"
      },
      "AlertDialogContent": {
        "asChild": "boolean",
        "deferPointerDownOutside": "boolean"
      },
      "AlertDialogHeader": {},
      "AlertDialogFooter": {},
      "AlertDialogTitle": {
        "asChild": "boolean"
      },
      "AlertDialogDescription": {
        "asChild": "boolean"
      },
      "AlertDialogCancel": {
        "asChild": "boolean"
      },
      "AlertDialogAction": {
        "asChild": "boolean",
        "variant": "'default' | 'destructive'"
      }
    },
    "defaults": {
      "AlertDialogAction": {
        "variant": "'default'"
      }
    }
  },
  "dialog": {
    "importLine": "import { Dialog, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from '@/components/ui/dialog'",
    "component": "Dialog",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "modal",
        "type": "boolean",
        "description": "켜면 열린 동안 바깥과 상호작용할 수 없어요."
      }
    ],
    "parts": {
      "Dialog": {
        "open": "boolean",
        "defaultOpen": "boolean",
        "modal": "boolean"
      },
      "DialogTrigger": {
        "asChild": "boolean"
      },
      "DialogClose": {
        "asChild": "boolean"
      },
      "DialogContent": {
        "asChild": "boolean",
        "deferPointerDownOutside": "boolean",
        "size": "'default' | 'sm' | 'lg'",
        "showClose": "boolean"
      },
      "DialogHeader": {},
      "DialogFooter": {},
      "DialogTitle": {
        "asChild": "boolean"
      },
      "DialogDescription": {
        "asChild": "boolean"
      }
    },
    "defaults": {
      "DialogContent": {
        "size": "'default'",
        "showClose": "true"
      }
    }
  },
  "empty-state": {
    "importLine": "import { EmptyState, EmptyStateIcon, EmptyStateTitle, EmptyStateDescription, EmptyStateAction } from '@/components/ui/empty-state'",
    "component": "EmptyState",
    "props": [
      {
        "name": "variant",
        "type": "'error' | 'empty' | 'no-results' | 'no-permission'",
        "default": "'empty'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "size",
        "type": "'default' | 'compact'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "EmptyState": {
        "variant": "'error' | 'empty' | 'no-results' | 'no-permission'",
        "size": "'default' | 'compact'"
      },
      "EmptyStateIcon": {},
      "EmptyStateTitle": {},
      "EmptyStateDescription": {},
      "EmptyStateAction": {}
    },
    "defaults": {
      "EmptyState": {
        "variant": "'empty'",
        "size": "'default'"
      }
    }
  },
  "popover": {
    "importLine": "import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'",
    "component": "Popover",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "modal",
        "type": "boolean",
        "description": "켜면 열린 동안 바깥과 상호작용할 수 없어요."
      }
    ],
    "parts": {
      "Popover": {
        "open": "boolean",
        "defaultOpen": "boolean",
        "modal": "boolean"
      },
      "PopoverTrigger": {
        "asChild": "boolean"
      },
      "PopoverContent": {
        "asChild": "boolean",
        "side": "'top' | 'right' | 'bottom' | 'left'",
        "sideOffset": "number",
        "align": "'center' | 'start' | 'end'",
        "alignOffset": "number",
        "arrowPadding": "number",
        "avoidCollisions": "boolean",
        "sticky": "'partial' | 'always'",
        "hideWhenDetached": "boolean",
        "updatePositionStrategy": "'always' | 'optimized'",
        "deferPointerDownOutside": "boolean"
      }
    },
    "defaults": {
      "PopoverContent": {
        "sideOffset": "8",
        "align": "'center'",
        "collisionPadding": "16"
      }
    }
  },
  "progress": {
    "importLine": "import { Progress } from '@/components/ui/progress'",
    "component": "Progress",
    "props": [
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "max",
        "type": "number",
        "description": "다 찼다고 볼 값이에요."
      },
      {
        "name": "getValueLabel",
        "type": "((value: number, max: number) => string)",
        "description": "진행 값을 화면 읽기 프로그램이 읽을 글로 바꾸는 함수예요."
      },
      {
        "name": "size",
        "type": "'default' | 'sm'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "variant",
        "type": "'default' | 'destructive' | 'success' | 'warning'",
        "default": "'default'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "value",
        "type": "number",
        "description": "지금 값이에요. 주면 바깥에서 값을 쥐어요."
      },
      {
        "name": "indicatorProps",
        "type": "(ProgressIndicatorProps & RefAttributes<HTMLDivElement> & { [dataAttr: `data-${string}`]: string; })",
        "description": "채워지는 막대 요소에 그대로 넘길 속성이에요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof ProgressPrimitive.Root>",
    "parts": {
      "Progress": {
        "asChild": "boolean",
        "max": "number",
        "size": "'default' | 'sm'",
        "variant": "'default' | 'destructive' | 'success' | 'warning'",
        "value": "number"
      }
    },
    "defaults": {
      "Progress": {
        "size": "'default'",
        "variant": "'default'"
      }
    }
  },
  "sheet": {
    "importLine": "import { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription } from '@/components/ui/sheet'",
    "component": "Sheet",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "modal",
        "type": "boolean",
        "description": "켜면 열린 동안 바깥과 상호작용할 수 없어요."
      }
    ],
    "parts": {
      "Sheet": {
        "open": "boolean",
        "defaultOpen": "boolean",
        "modal": "boolean"
      },
      "SheetTrigger": {
        "asChild": "boolean"
      },
      "SheetClose": {
        "asChild": "boolean"
      },
      "SheetContent": {
        "asChild": "boolean",
        "deferPointerDownOutside": "boolean",
        "size": "'default' | 'sm' | 'lg'",
        "side": "'top' | 'right' | 'bottom' | 'left'",
        "showClose": "boolean"
      },
      "SheetHeader": {},
      "SheetFooter": {},
      "SheetTitle": {
        "asChild": "boolean"
      },
      "SheetDescription": {
        "asChild": "boolean"
      }
    },
    "defaults": {
      "SheetContent": {
        "size": "'default'",
        "side": "'right'",
        "showClose": "true"
      }
    }
  },
  "skeleton": {
    "importLine": "import { Skeleton } from '@/components/ui/skeleton'",
    "component": "Skeleton",
    "props": [
      {
        "name": "shape",
        "type": "'title' | 'circle' | 'text' | 'block'",
        "default": "'text'",
        "description": "모양이에요. 자리에 놓일 실제 요소의 모양을 따라가요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'div'>",
    "parts": {
      "Skeleton": {
        "shape": "'title' | 'circle' | 'text' | 'block'"
      }
    },
    "defaults": {
      "Skeleton": {
        "shape": "'text'"
      }
    }
  },
  "spinner": {
    "importLine": "import { Spinner } from '@/components/ui/spinner'",
    "component": "Spinner",
    "props": [
      {
        "name": "size",
        "type": "'default' | 'sm' | 'lg'",
        "default": "'default'",
        "description": "크기예요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<'svg'>",
    "parts": {
      "Spinner": {
        "size": "'default' | 'sm' | 'lg'"
      }
    },
    "defaults": {
      "Spinner": {
        "size": "'default'"
      }
    }
  },
  "toast": {
    "importLine": "import { ToastProvider, ToastViewport, Toast, ToastTitle, ToastAction, ToastClose } from '@/components/ui/toast'",
    "component": "Toast",
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "forceMount",
        "type": "true",
        "description": "켜면 닫혀 있어도 DOM에 남겨요. 애니메이션을 바깥에서 다룰 때 써요."
      },
      {
        "name": "onPause",
        "type": "(() => void)",
        "description": "포인터를 올리거나 포커스해 닫히는 시간이 멈출 때 불려요."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "description": "켜면 자기 요소 대신 자식 요소에 모양과 동작을 입혀요."
      },
      {
        "name": "onEscapeKeyDown",
        "type": "((event: KeyboardEvent) => void)",
        "description": "Esc를 누를 때 불려요. 기본 동작을 막아 닫히지 않게 할 수 있어요."
      },
      {
        "name": "type",
        "type": "'foreground' | 'background'",
        "description": "알림의 급한 정도예요. foreground는 화면 읽기 프로그램이 바로 읽어요."
      },
      {
        "name": "duration",
        "type": "number",
        "description": "스스로 닫히기까지의 시간이에요."
      },
      {
        "name": "onResume",
        "type": "(() => void)",
        "description": "멈췄던 닫히는 시간이 다시 흐를 때 불려요."
      },
      {
        "name": "onSwipeStart",
        "type": "((event: SwipeEvent) => void)",
        "description": "밀어서 닫기를 시작할 때 불려요."
      },
      {
        "name": "onSwipeMove",
        "type": "((event: SwipeEvent) => void)",
        "description": "밀어서 닫는 중에 불려요."
      },
      {
        "name": "onSwipeCancel",
        "type": "((event: SwipeEvent) => void)",
        "description": "밀어서 닫기를 그만둘 때 불려요."
      },
      {
        "name": "onSwipeEnd",
        "type": "((event: SwipeEvent) => void)",
        "description": "밀어서 닫기를 마칠 때 불려요."
      },
      {
        "name": "variant",
        "type": "'default' | 'destructive' | 'success'",
        "default": "'default'",
        "description": "모양 갈래예요. 값마다 쓰는 자리는 Design 탭의 Properties에 있어요."
      },
      {
        "name": "className",
        "type": "string",
        "description": "바깥 요소에 더할 클래스예요. 폭과 바깥 여백만 바꿔요."
      }
    ],
    "rest": "React.ComponentProps<typeof ToastPrimitive.Root>",
    "parts": {
      "ToastProvider": {
        "duration": "number",
        "swipeDirection": "'right' | 'left' | 'up' | 'down'",
        "swipeThreshold": "number"
      },
      "ToastViewport": {
        "asChild": "boolean"
      },
      "Toast": {
        "open": "boolean",
        "defaultOpen": "boolean",
        "asChild": "boolean",
        "type": "'foreground' | 'background'",
        "duration": "number",
        "variant": "'default' | 'destructive' | 'success'"
      },
      "ToastTitle": {
        "asChild": "boolean"
      },
      "ToastAction": {
        "asChild": "boolean"
      },
      "ToastClose": {
        "asChild": "boolean"
      }
    },
    "defaults": {
      "Toast": {
        "variant": "'default'"
      }
    }
  },
  "tooltip": {
    "importLine": "import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip'",
    "component": "Tooltip",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "description": "안에 놓일 내용이에요."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "열림 상태예요. 주면 바깥에서 상태를 쥐어요."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "default": "false",
        "description": "처음 열림 상태예요."
      },
      {
        "name": "onOpenChange",
        "type": "((open: boolean) => void)",
        "description": "열리거나 닫힐 때 새 상태를 받아요."
      },
      {
        "name": "delayDuration",
        "type": "number",
        "description": "가리킨 뒤 뜨기까지 기다리는 시간이에요."
      },
      {
        "name": "disableHoverableContent",
        "type": "boolean",
        "description": "켜면 내용 위로 포인터를 옮겨도 닫혀요."
      }
    ],
    "parts": {
      "Tooltip": {
        "open": "boolean",
        "defaultOpen": "boolean",
        "delayDuration": "number",
        "disableHoverableContent": "boolean"
      },
      "TooltipTrigger": {
        "asChild": "boolean"
      },
      "TooltipContent": {
        "asChild": "boolean",
        "side": "'top' | 'right' | 'bottom' | 'left'",
        "sideOffset": "number",
        "align": "'center' | 'start' | 'end'",
        "alignOffset": "number",
        "arrowPadding": "number",
        "avoidCollisions": "boolean",
        "sticky": "'partial' | 'always'",
        "hideWhenDetached": "boolean",
        "updatePositionStrategy": "'always' | 'optimized'",
        "placement": "'top-left' | 'top-center' | 'top-right' | 'right-top' | 'right-center' | 'right-bottom' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'left-top' | 'left-center' | 'left-bottom'",
        "showTail": "boolean"
      },
      "TooltipProvider": {
        "delayDuration": "number",
        "skipDelayDuration": "number",
        "disableHoverableContent": "boolean"
      }
    },
    "defaults": {
      "Tooltip": {
        "defaultOpen": "false"
      },
      "TooltipContent": {
        "sideOffset": "6",
        "showTail": "true"
      }
    }
  }
}
