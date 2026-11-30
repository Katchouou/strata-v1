# Common Layout Recipes

Values were read-only retrieved from the Figma Plugin API on 2026-11-18. The source is the Common Layout page `2750:36102` of file `xV7pB7M24jcRkykUKas7pl`. Sizes are in original design pixels, and coordinates are relative to the top-left corner of each 1440×900 sample. Screenshots are for checking appearance; measurements come from node properties.

This page specifies how regions are placed and combined. Each control is still provided by the React library. Business names, fields, row counts, teams, and node counts are replaced according to user requirements; the sample content does not define fields that a new page must include.

## Choosing a layout from natural language

| User description | Recipe to use | Main content |
| --- | --- | --- |
| Task center, task overview, global task list | task-list | Filter + table + pagination, without a business side navigation |
| Data entries, member list, and other second-level business lists within a task | data-entries | List with Navigation and a back row |
| Task settings, parameter configuration, entry points for label or tool configuration | task-settings | With navigation, centered form, fixed bottom actions |
| Workflow, node orchestration, node or team configuration | workflow | With navigation, node flow, built-in right-side configuration panel |

Users don't need to name components. The agent picks a recipe based on the page's role, then picks variants based on the component docs. A new page reuses the shell and spacing of the closest recipe, and the business area combines existing components as needed.

## Shared admin shell

Applies to the five samples on this page. Other immersive tool pages have their own layouts and cannot directly use the margins here.

| Region | Measured at 1440×900 | Basis for adaptive implementation |
| --- | --- | --- |
| Page | padding 20 on all four sides, vertical gap 12 | Flex column, container fills the viewport |
| Header | x20 y20, 1400×52, corner radius 16 | Height fixed at 52, width W−40 |
| Header interior | padding 12 top and bottom, 20 left and right | Use the Header's default appearance directly |
| Main area | x20 y84, 1400×796 | `flex:1; min-height:0`, height H−104 |
| Navigation, when there is a business side navigation | x20 y84, 162×796, corner radius 16 | Width fixed at 162, height fills the main area |
| Side navigation to main content | gap 12 | Flex row |
| Right main content card | x194 y84, 1226×796, corner radius 16 | Width W−214, height fills the main area |
| Right content card padding | top 16, right 12, bottom 8, left 12, vertical gap 12 | Keep the container layout according to the recipe |
| Back / task name row | x206 y100, 1202×18, internal gap 10 | Height 18, width follows the main content |

Header needs the full `items` passed in. The default first-level navigation is 工作台 (Workbench), 任务中心 (Task center), 团队中心 (Team center); in task scenarios 任务中心 is selected. The right side reuses `IconButton variant="default"` for settings and notifications, plus `Avatar`. The logo and wordmark use the Header's default assets.

Pages with a business side navigation reuse `Navigation`. The samples include 数据条目 (Data entries), 任务统计 (Task statistics), 成员配置 (Member configuration), 工作流 (Workflow), 导入导出 (Import/export), and 任务设置 (Task settings); set `activeKey` according to the current page. Side navigation padding is 12/12/8/12, menu gap 4, with the collapse control at the bottom. Don't replace the business navigation with a new node library.

Background semantics follow the current library: background-1 for the page base, background-3 for Header/Navigation/main content cards, and background-2 for the table body and the workflow configuration panel. Icons, hover, and selected states are implemented by the components.

## task-list

Figma node `2795:38901`; see [task-list.png](task-list.png) for its appearance. Its original name is “任务表单样例” (Task form sample), but its page content is a task list.

- The main content card is at x20 y84, width 1400, height 796; padding 12/12/8/12.
- Filter action row x32 y96, 1376×32. The left filter group has internal gap 12, the right button group has gap 12, and the two groups sit at opposite ends.
- The sample filter combination is Filter + date Filter + Search. The corresponding instances are 136, 136, and 255 wide and 32 high. The width 136 is this sample's instance size and must be set through supported layout properties; don't globally override the Filter default size.
- The two buttons on the right are Secondary / Primary, both with a leading icon, measured at 96×32. This is a style sample of the same action; when generating a real business page, choose the appropriate number and hierarchy according to requirements.
- Table x32 y140, 1376×680, corner radius 8. Header and row height are both 40. Text, node state, current node, tool type, and actions are expressed through Table column definitions.
- Pagination area x32 y832, 1376×32; the total is on the left and the Pagination component on the right. The number of table records varies with the data and the viewport.

## data-entries

Figma node `2813:41474`; see [data-entries.png](data-entries.png) for its appearance.

- Uses the shared shell, with 数据条目 selected in Navigation.
- Gap 12 after the back row; filter action row x206 y130, 1202×32.
- Table x206 y174, 1202×640, corner radius 8.
- Pagination area x206 y826, 1202×32, total left-aligned and Pagination right-aligned.
- Table, Filter, Search, Button, and Pagination reuse the corresponding components directly. Ordinary table column configuration is independent of the current data; don't force sample content such as content, task status, or tool type into other business pages.

## task-settings

Figma node `2870:51766`; see [task-settings.png](task-settings.png) for its appearance.

- Uses the shared shell, with 任务设置 selected in Navigation. The back row stays at x206 y100.
- The top Switcher is at x679 y130, 256×32, at the horizontal center of the main content. Container padding 4, gap 4, options 80×24. The sample options are 基础设置 (Basic settings), 标签配置 (Label configuration), 工具配置 (Tool configuration), with the first selected.
- Settings scroll container x206 y174, 1202×638, top padding 24. The content column is 720 wide and horizontally centered. The 241 on each side comes from `(1202−720)/2` and must not be fixed at 241 for arbitrary viewports.
- The first settings group starts at x447 y198, width 720. Title row height 24, gap 16 from title to card, gap 16 between cards, gap 32 between settings groups.
- The sample form card is 720 wide and 264 high, corner radius 8, padding 16 top and bottom and 24 left and right, internal gap 16. The usable width for the inner form is 672. Card height is determined by the real field content.
- The sample contains three input states: empty at rest, filled at rest, and disabled; the first item has description text. Don't render “有值静止” (filled at rest) as typing or focused.
- The bottom Fixed Bar is at x206 y824, 1202×48, padding 8 top and bottom, buttons right-aligned, gap 8. Cancel uses Secondary and Save uses Primary, both 80×32 in the sample.
- In implementation, let the settings content area scroll independently, keeping the Header, business navigation, and bottom actions reachable. This is an implementation strategy inferred from the clipping and fixed regions; Figma does not give all the runtime scrolling details.

## workflow

Node configuration node `2893:57586`, team configuration node `2893:55460`; see [workflow-node.png](workflow-node.png) and [workflow-team.png](workflow-team.png) for their appearance.

- Uses the shared admin shell, with 工作流 selected in Navigation. The main content is a single 1226×796 card.
- Keep the back row. The flow container starts at x206 y130, 1202×682, top padding 24.
- The flow axis is horizontally centered relative to the whole main content; in the sample the center is x807. The right panel overlays the content area, and the node axis does not switch to being centered in the remaining blank space when the panel appears.
- Node group x727 y154, 160×696. Start compact node 84×42, editable nodes 160×78, end compact node 84×42, connector length 60 between adjacent nodes.
- The sample node order is 原始数据 (Raw data), 标注 (Annotation), 标注内审 (Annotation internal review), 审核 (Review), 验收 (Acceptance check), 合格数据 (Qualified data). Use NodeCard / NodeFlow directly, with types corresponding to annotation, internal-review, review, and acceptance.
- The sample zoom is 100%. The canvas zooms only the flow content; Header, Navigation, and the configuration panel keep their own sizes. Verify the appearance at 100% first, then verify zooming and panning.
- The right `SidePanel kind="workflow"` is at x1162 y92, 250×780, corner radius 16, padding 16, inner width 218. Relative to the main content it is right 8, top 8, bottom 8; it does not occupy its own grid column.
- At the top of the panel are 节点配置 (Node configuration) / 团队配置 (Team configuration); tabs are 56 wide, 32 high, 20 apart, with a blue bar under the selected tab. Controlled through SidePanel's tabs and activeKey.
- The bottom-left Fixed Bar starts at x206 y824, 1202×48. The zoom control container is at x206 y828, 175×40, corner radius 8, padding 8 top and bottom and 12 left and right, gap 8.
- The control order is fit, zoom out, 100% value, zoom in. Icon buttons 24×24, value input 55×24. Existing base controls are composition candidates; when sample sizes differ from the default components, record the difference.
- The fit button is `<Button variant="brandText" size="small" iconOnly icon={<WorkflowFitIcon />} aria-label="适应画布" onClick={fit} />`. The icon comes from the Floating Bar's Scan slot (16×16); `fit` connects to the page's existing fit-to-canvas action.
- This sample has no left node library, extra large page title, dot grid, aspect-ratio frame, or 16:9 ratio menu. Add them in an appropriate area only when the user asks for the corresponding feature.

### Selecting and deselecting nodes

Follow the controlled interaction of NodeCardDemo. Clicking a different node switches to it, and clicking the same node again deselects it; clicking blank canvas clears the selection; the original selection is kept after a canvas drag ends. After clearing, collapse the node/team configuration panel, and when a node is selected again, restore that node's existing data. Operating configuration controls, popup menus, and the zoom bar does not clear the selection. The selection state must support null and must not fall back to selecting the first node. Enter/Space behaves the same as mouse switching.

### Node configuration content

Panel content starts at local x16 y64, width 218, vertical gap 12.

- The node name form is 218×116, label height 18, gap 8, and the Input instance below is heightened to 90. The instance is still Input; don't call it a standard Textarea variant based on the screenshot alone.
- The 可打回至 (Can send back to) area is 218×46, label height 20, gap 8, with Checkboxes laid out horizontally below, gap 16. In the sample 标注 is checked and 内审 and 审核 are unchecked. This is demo data; real selectable targets must be decided by the business.
- After the divider come two rows, 快捷通过 (Quick approve) and 快捷打回 (Quick send back); each row is 28 high, and “添加团队” (Add team) on the right uses a brand text button. Composed from parts such as SidePanelTitleRow, Checkbox, and Button.
- The sample does not define a “必须通过此节点” (Must pass this node) switch, a node type selector, or a separate task description field; without a user requirement, don't add these assumptions to the standard recipe.

### Team configuration content

- The content container starts at local x16 y64, width 218, height 700, with the upper content separated from the bottom action.
- At the top is 已添加团队 (Added teams) with a plus button, then gap 12, then Search 218 wide and 32 high.
- Team rows: avatar 20×20, name 12px, gap 8 between avatar and name, gap 12 between rows; the remove button appears only on removable items.
- The “全部删除” (Delete all) Secondary button is 218×32, fixed at the bottom of the panel content. The actual delete, search, and add callbacks are state maintained by the prototype.

## Size sources and viewport changes

Accurately read measurements are in [measurements.json](measurements.json), which keeps the original node IDs, coordinates, and layout properties. The five PNGs are original 1440×900 renders from the same read.

1440×900 is the measured baseline. When the width changes, the shell keeps the fixed 20 margin, 52 Header, 12 gap, and 162 navigation, and the main content flexes; the 720 settings column uses max-width and is allowed to narrow. The workflow panel stays at 250, and the other regions may pan and zoom. When the viewport is too small, strategies such as collapsing the navigation or scrolling content may be used, but these small-screen behaviors are implementation inferences that need separate testing; don't claim Figma defines the corresponding breakpoints.

## Differences between the current design and the React implementation

| Difference | Figma sample | Current React | Handling |
| --- | --- | --- | --- |
| Header navigation item height | 24 | 32 | Check the content and blue bar position, and record it as a component-level alignment item |
| Processing node height | 78 | 80, already noted in the node docs | The four nodes total a height difference of 8; record the offset at the end of the flow, and avoid masking it by changing the page's global font size |
| Workflow name form | label 12, Input heightened to 90 | Field regular label 14, Input default 32 | Verified that Input's style can set height 90 and alignItems:flex-start; the label font size difference still awaits component calibration |
| Filter instance width | 136 | Default 150 | Can be configured through the style layout width supported by the instance, and verified separately |
| Team row | 20 | 24 in the SidePanelTeam docs | Mark the difference and verify the actual render |
| Zoom value box | 55×24 Fill instance | Input default min-width 80 | Verified that it can be expressed with size="small", variant="fill", and width 55, minWidth 55 set through the component style |

| Workflow panel tab bar height | 32 | Measured 24 | The content area therefore moves up 8; this is a SidePanel component-level difference |
| Compact start/end node width | 84 | “原始数据” measured at 86 | Keep the component's own border and size, and record the difference |

The component differences above have not been changed yet. The 100% node size, the panel tab bar height, and the Header tabs still need component-level calibration.

## React workflow regression record

Header, Navigation, NodeFlow/NodeCard, SidePanel, and its configuration parts were actually composed according to this recipe and measured in a 1440×900 browser. The page shell, content start point, and panel position are aligned; values are in [react-workflow-regression.json](react-workflow-regression.json). This record verifies that the layout rules and component APIs can compose the target structure; remaining differences are in the table above.

- The positions and sizes of the shared shell, Header, Navigation, and main content card all match the measurements.
- The configuration panel is x1162/y92, 250×780; NodeFlow is x727/y154, width 160, height 704 at 100%.
- The zoom bar is x206/y828, 175×40; the Fill Input achieves 55×24 through the component style.
- Node selection, name editing, team add/search/remove, reopening the configuration, zooming, and panning were tested. Flow data linkage and the viewport camera are handled by page state; no task flow executor is implemented.
- UI controls are imported directly from the React library; page CSS only defines the container placement in the recipe, with no new native buttons/inputs and no `.m-*` overrides of control specs.
