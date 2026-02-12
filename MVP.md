# 外贸小助手
我现在还不能直接读写 `supply-chain-helper` 这个仓库（当前沙箱只开放了部分目录），所以先把完整的 PRD 草稿用 Markdown 给你，你可以整体复制到 `MVP.md` 里。

下面内容就是建议写入的 `MVP.md`：

---

## 外贸比价助手小程序（MVP）设计草稿

基于微信小程序 + `tdesign-miniprogram` 的最小可用版本设计。

---

## 一、页面结构（信息架构）

### 1. 全局结构

- 底部 TabBar（3 个）
  - `tab-quote-projects`：比价项目
  - `tab-new`：新建（拍照/语音/手工录入）
  - `tab-mine`：我的

### 2. 页面列表

1. `pages/project/list`  
   - 比价项目列表页（Tab1：比价项目）
2. `pages/project/detail`  
   - 单个比价项目详情（报价列表 + TOP3 推荐）
3. `pages/quote/create`  
   - 新建报价入口页（选择：拍照 / 语音 / 手工）
4. `pages/quote/create-photo`  
   - 拍照录入报价（含 OCR 结果确认）
5. `pages/quote/create-voice`  
   - 语音录入报价（语音转文字 → 字段确认）
6. `pages/quote/create-manual`  
   - 手工录入报价表单
7. `pages/quote/detail`  
   - 报价详情 / 编辑页
8. `pages/order/preview`  
   - 报价/订单预览页（一键生成给客户的版本）
9. `pages/mine/index`  
   - 我的资料 / 基础设置页

> 说明：MVP 阶段不拆太细，更多管理类功能暂不独立出新页面。

---

## 二、各页面功能与 UI 草图（基于 tdesign-miniprogram）

### 1. `pages/project/list` – 比价项目列表

**主要功能：**
- 展示当前用户的所有「比价项目」
- 支持搜索、按时间排序
- 入口：点击某一项进入 `project/detail`
- 右上角按钮：新建比价项目（简单弹框）

**推荐组件：**
- `t-navbar`：标题「比价项目」
- `t-search`：顶部搜索项目名/客户名
- `t-pull-down-refresh` + `t-list`：项目列表
- `t-cell` / `t-cell-group`：每个项目一行
- `t-fab` 或右上角 `t-icon`：新建项目

**单项信息示例：**
- 项目名称：`客户A - 儿童玩具车 - 2025春季`
- 客户名（可选）：`客户A`
- 报价数：`10 条`
- 最近更新时间
- 简要提示：`已选TOP3 / 未选供应商`

---

### 2. `pages/project/detail` – 比价项目详情（报价列表 + TOP3）

**主要功能：**
- 展示某个比价项目下所有供应商报价
- 显示每条报价的：供应商名、价格、交期、总评分、异常低价标记
- 支持排序（按总分、按单价）
- 支持一键筛选 TOP3
- 入口到「生成报价/订单」页

**推荐组件：**
- `t-navbar`：标题=项目名，右侧「生成报价」
- `t-tabs`：  
  - Tab1：全部报价  
  - Tab2：TOP3 推荐
- `t-dropdown-menu`：排序选择（按总分、按单价、按交期）
- `t-card` / `t-cell`：每条报价卡片
- `t-tag`：标记「疑似异常低价」「推荐」
- `t-button`（底部 fixed）：`新建报价`（跳转 `quote/create`）

**单条报价卡片字段：**
- 供应商名称
- 单价（带货币符号）
- 交期（天）
- 综合评分（`t-rate` 或数字 + `t-progress`）
- 异常价标记：`t-tag theme="warning"`：价格异常低，注意核实
- 点击整卡进入 `quote/detail`

---

### 3. `pages/quote/create` – 新建报价入口

**主要功能：**
- 用户在当前项目下选择「如何录入报价」：
  - 拍照录入
  - 语音录入
  - 手工录入

**推荐组件：**
- `t-navbar`：标题「新建报价」
- `t-grid` + `t-grid-item`：三个大入口按钮，图标 + 文案
  - 图标可用：拍照 / 麦克风 / 编辑
- 说明文案：简单一行，告诉用户推荐拍照/语音

---

### 4. `pages/quote/create-photo` – 拍照录入报价

**主要功能：**
1. 调用相机 / 相册拍摄报价单、名片或价签
2. 上传后调用 OCR，得到解析结果
3. 在表单中展示预填字段，用户确认/修改后保存为一条报价

**推荐组件：**
- `t-navbar`：标题「拍照录入」
- 上半部分：简易步骤提示（可以用 `t-steps` 或普通文案）
- `t-upload`：单张图片上传（限制为 1 张）
- OCR 结果出来后：
  - 使用 `t-form` + `t-input` / `t-textarea` / `t-picker`：
    - 供应商名称
    - 产品名称
    - 规格说明（`t-textarea`）
    - 货币（`t-picker` / `t-select`）
    - 单价（`t-input type="number"`）
    - MOQ
    - 交期（天）
- 底部 `t-button`：
  - 保存并返回项目详情

> 说明：MVP 阶段可以先用「点击上传 → loading → 出结果」的简单流程，不做复杂进度条。

---

### 5. `pages/quote/create-voice` – 语音录入报价

**主要功能：**
1. 用户长按/点击按钮说一段自然语言描述报价
2. 系统转文字并做字段解析
3. 展示为可编辑表单，用户确认/修改后保存

**推荐组件：**
- `t-navbar`：标题「语音录入」
- 中间一个大圆按钮（用自定义 + `t-icon`），下方说明示例话术
- 转写完成后：
  - 显示「识别文字原文」在一个 `t-textarea` 中
  - 下方同样是 `t-form` + `t-input` 字段，显示解析后的结果
- 底部 `t-button`：保存报价

---

### 6. `pages/quote/create-manual` – 手工录入报价

**主要功能：**
- 直接填写结构化表单生成一条报价

**推荐组件：**
- `t-navbar`：标题「手工录入」
- `t-form` + `t-form-item`：
  - 供应商（`t-input` 或简单 `t-picker`）
  - 产品名称
  - 规格说明（`t-textarea`）
  - 货币（下拉）
  - 单价、MOQ、交期
  - 质量印象（`t-rate`）
  - 管理水平（`t-rate`）
  - 历史合作体验（`t-radio-group`：未合作/一般/良好）
- 底部按钮：保存

---

### 7. `pages/quote/detail` – 报价详情 / 编辑

**主要功能：**
- 查看某条报价的全部信息
- 支持修改字段（特别是质量/管理评分）
- 显示是否被标记为异常低价，以及原因说明（同项目其他报价的均价参考）

**推荐组件：**
- `t-navbar`：标题=供应商名（右侧编辑/保存）
- `t-cell-group`：只读信息（创建时间、来源方式等）
- `t-form`：可编辑字段
- 异常价提醒：`t-alert` 或 `t-message` 风格组件

---

### 8. `pages/order/preview` – 报价/订单预览

**主要功能：**
- 汇总当前项目中选中的 1~N 条报价，生成一个对客户友好的报价/订单视图
- 支持：截图/保存图片、复制文本

**页面结构建议：**
- 顶部：我方公司信息（从「我的资料」读取）
- 中部：客户信息（项目中记录的 clientName）
- 表格区域（可用 `t-table` 或自绘：
  - 产品名
  - 规格
  - 数量（默认=MOQ 或用户可编辑）
  - 单价
  - 小计
  - 交期
- 底部：
  - 总金额（可选）
  - 贸易条款（简单枚举）
  - 备注说明

**操作按钮：**
- `t-button`：保存为图片（可以后续用 canvas 或直接让用户截图）
- `t-button`：复制文本版（拼装成纯文本）

---

### 9. `pages/mine/index` – 我的资料 / 设置

**主要功能：**
- 编辑个人名片信息（公司、姓名、电话、邮箱）
- 设置默认币种
- 查看使用说明 / 关于

**推荐组件：**
- `t-navbar`：标题「我的」
- `t-cell-group`：
  - 个人资料（进入表单页或直接内联编辑）
  - 默认币种（`t-picker`）
  - 权重查看（此版本可只显示，不开放编辑）
- 底部小号文字：版本号、版权信息

---

## 三、接口设计草稿（REST 风格）

> 说明：这里按「自建后端 REST API」来设计；如果你用云开发，可将每个接口映射为云函数。

### 1. 鉴权相关（MVP 可选）

MVP 可先不做复杂登录，直接用微信 openid 做用户区分。

- `POST /api/auth/login`
  - 说明：前端传 `code`，后端用 `jscode2session` 获取 openid
  - Request：
    - code: string
  - Response：
    - userId: string
    - token: string（可选，或者直接用 openid）

### 2. 用户信息

- `GET /api/user/profile`
  - 返回当前用户资料
  - Response：
    - id
    - name
    - company
    - email
    - phone
    - defaultCurrency

- `PUT /api/user/profile`
  - 更新用户资料
  - Body：
    - name?
    - company?
    - email?
    - phone?
    - defaultCurrency?

---

### 3. 比价项目 Project

- `GET /api/projects`
  - Query：
    - keyword? (按项目名/客户名模糊查询)
  - Response：
    - [ { id, name, clientName, quoteCount, updatedAt } ]

- `POST /api/projects`
  - Body：
    - name: string
    - clientName?: string
  - Response：
    - { id, ... }

- `GET /api/projects/{projectId}`
  - 返回项目详情基础信息
  - Response：
    - { id, name, clientName, createdAt, updatedAt }

> 报价列表和评分可以单独接口。

---

### 4. 报价 Quote

- `GET /api/projects/{projectId}/quotes`
  - Query：
    - sortBy? = totalScore | price | leadTime
    - top? = 3 （可选，只取TOP N）
  - Response：
    - [ QuoteSummary ]
  - QuoteSummary 字段示例：
    - id
    - supplierName
    - currency
    - unitPrice
    - leadTimeDays
    - totalScore
    - isAbnormalLow
    - createdAt

- `POST /api/projects/{projectId}/quotes`
  - 新建一条报价
  - Body：
    - supplierName: string
    - productName: string
    - specText: string
    - currency: string
    - unitPrice: number
    - moq: number
    - leadTimeDays: number
    - qualityScore?: number
    - managementScore?: number
    - historyScore?: number
    - sourceType: 'photo' | 'voice' | 'manual'
    - ocrRawText?: string
    - voiceRawText?: string
  - 后端逻辑：
    - 保存记录
    - 根据该 `projectId` 全部报价重新计算价格均值/方差 → 标记 `isAbnormalLow`
    - 计算 `totalScore`
  - Response：创建后的 Quote 对象

- `GET /api/quotes/{quoteId}`
  - 返回完整详情
  - Response：
    - 所有字段（含评分、异常标记）

- `PUT /api/quotes/{quoteId}`
  - 更新报价（例如用户修改评分）
  - Body（部分字段）：
    - unitPrice?
    - moq?
    - leadTimeDays?
    - qualityScore?
    - managementScore?
    - historyScore?
  - 逻辑：
    - 更新后重新计算当前项目下的所有 `totalScore` / `isAbnormalLow`
  - Response：更新后的 Quote

- `DELETE /api/quotes/{quoteId}`
  - 删除报价（可选，MVP 可不优先）

---

### 5. OCR / 语音解析（可封装为单独接口）

- `POST /api/parse/ocr`
  - 用于 `create-photo` 页面
  - Body：
    - imageUrl 或 base64
  - Response：
    - supplierName?
    - productName?
    - specText?
    - currency?
    - unitPrice?
    - moq?
    - leadTimeDays?

- `POST /api/parse/voice`
  - 用于 `create-voice` 页面（前端可先用小程序自带语音识别，后端只做字段解析）
  - Body：
    - text: string
  - Response：
    - 同上字段

> MVP 可以先不自己做 ASR（语音转文字），而是用小程序的「语音输入」→ 得到文字后走 `parse/voice`。

---

### 6. 报价/订单预览数据

- `POST /api/projects/{projectId}/order-preview`
  - Body：
    - quoteIds: string[]  // 选中的报价ID 列表
    - quantities?: { [quoteId]: number }  // 可选数量
  - Response：
    - customer: { name? }
    - myCompany: { name, contact, phone, email }
    - items: [
      {
        productName,
        specText,
        currency,
        unitPrice,
        quantity,
        amount,
        leadTimeDays,
        supplierName?
      }
    ]
    - totalAmount?
    - tradeTerm?
    - remark?

> 前端据此渲染 H5 页面，方便截图或复制文本。

---

## 四、后续迭代提示（超出 MVP，不强制实现）

- 权重自定义（价格/质量/交期等的权重）
- 简单 CRM：客户列表、联系人管理
- 多人协作（同一团队多个账号）
- 更完整的 PDF 导出、邮件一键发送

---

你可以把上面的内容整段复制到 `MVP.md`，后面我们可以在此基础上继续细化某一页的交互或直接开始写小程序代码（包含 tdesign-miniprogram 的具体组件使用示例）。