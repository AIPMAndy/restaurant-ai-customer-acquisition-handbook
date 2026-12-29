# 活动保本单量 · Promotion break-even

[手册首页](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/) · [算例正文](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/#worked-example) · [JSON](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/task-examples.json) · [AI 导读](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/llms.txt)

静态网页使用说明，没有远程计算接口。无需登录。可直接按下列公式复算，或打开练习链接，依次填字段并提交。无需打卡、分享、付款或发送咨询。

Read the examples or open a worksheet, fill the fields in order and press Submit. No account, API, progress updates or outreach required. For English, set lang=en in the worksheet link.

- 教学模拟，链接说明方法，示例数字不代表实际经营结果。 Simulations only. Sources document the method. Figures are not observed results.
- 输入只在本页处理。不要填写客户资料，也不要将输入放进链接。 Entries stay on this page. Omit customer data and keep inputs out of links.
- 固定投入 ÷ 单笔新增贡献，按分计算、向上取整。 Divide fixed cost by incremental contribution in cents. Round up to whole orders.
- 同一币种，非负数，最多 8 位整数和 2 位小数。 Enter nonnegative amounts in one currency. Use up to eight whole digits and two decimals.
- 两项均须为正。单笔贡献小于或等于零时，新增订单无法覆盖这笔投入。 Both costs and contribution must be positive. Orders contributing zero or less cannot recover promotion costs.
- 核对核销、实付与退款，再和相似营业日比较。售券量不能证明新增订单量。 Reconcile redemptions, payments and refunds against comparable days.

## 活动花 120 元，每单贡献 18 元，要多卖几单？

A promotion costs ¥120. Each extra order contributes ¥18. How many more orders are needed?

120 ÷ 18 ≈ 6.67，向上取整为 7 笔新增订单。6 笔还差 12 元，7 笔扣除活动费后余 6 元，尚未扣门店固定成本。

¥120 ÷ ¥18 ≈ 6.67. Round up to seven additional orders. Six leave a ¥12 shortfall. Seven leave ¥6 before store overhead.

[填表复算](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/?lang=zh&menu=noodles#worksheet) · [引用这段说明](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/#exercise-1)

1. 活动固定投入（元） / Fixed campaign cost (CNY) · CNY · `#wk-field-0` → `120.00`
2. 每笔新增订单贡献（元） / Contribution per extra order (CNY) · CNY · `#wk-field-1` → `18.00`

提交后检查 / Expected in `#wk-head` → **7**。同时核对说明和建议 `#wk-basis`、`#wk-list`。

按实际核销、收款和退款核对，比同类营业日多出的订单才可作为增量估计。食材、折扣和平台费先扣除，不能重复扣活动费。单笔贡献须为正。 Verify redemptions, payments and refunds. Estimate incremental orders against comparable days. Deduct ingredients, discounts and platform fees once. Contribution must be positive.

依据 / Method · [第 21 章 · 活动周报](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/guide/21.html) · [单笔贡献表](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/tools.html)

下一步 / Next · [核对到店与核销 / Compare visits and redemptions](https://aipmandy.github.io/restaurant-ai-customer-acquisition-handbook/funnel.html)

## 错误与边界 / Errors

`#wk-form button[type="submit"]` → `#wk-error` 为空且 `#wk-label` 标明“本次结果”或 “Your result” 时才读取自填结果。

核对标错的字段后重试。错误时仍可见的教学示例不能当作结果。

Read personal results only when `#wk-error` is empty and `#wk-label` says “Your result”. Correct the indicated field and resubmit. Do not read a worked example as the result of a failed calculation.
