# SRS Azzrk SHAMEL - Accounting module V1.0 - Part: Chart of Accounts (tree)

> Extract of `SRS-Azzrk-Shamel-Accounting-V.1.0.pdf` (PDF pages 471-474). The PDF is the source of truth.

## How to use this file for test cases

- Every bullet is one testable statement. Nesting = the SRS bullet level. `<!-- page N -->` = PDF page. A bold line = field name (table-row label) or heading.
- **[HIDDEN]** = red highlight in the PDF: the field/button must NOT be shown. Write a negative test (absent in the UI).
- **[YELLOW]** = yellow highlight (new/changed in this version). **[CYAN]** = cyan highlight (changed rule).
- Case patterns: Mandatory -> empty-save error; Min/Max length -> boundary (min-1, min, max, max+1); "numbers only" -> letters/specials rejected; read-only/label -> not editable; "displayed only when X" -> visible/hidden toggle; "fetched from X" -> auto-fill after selecting X; formulas (Net Amount = Net Rate * Qty, Shortage = Qty - Available, Total Weight = Weight/Unit * Qty, Paid/Credit/Refund Amount) -> value check; each Case/Note branch -> one case.
- Statuses: Invoice Status (Draft, Unpaid, Partially Paid, Fully Paid, Overdue, Return, Fully Credited, Cancelled; On Hold/Closed are red = hidden), Credit Status, Refund Status. Repeated in use case 1 and 4.
- SRS defects (not UI bugs): typos kept as written ("Credit Staus", "Grand Commision", "Total Avance"); copy-paste leftovers (use case 4 pre-conditions say Sales Order; address/terms text says Quotation; Save says "Sales order List"; Overdue rule says due date ">" current date; Delivery Note list says "quotations whose status is To Deliver"; Submit inside Hold pop-up).

## Existing material for the same module

- 546 cases: `Shamel-test-cases/SHAMEL_SalesInvoice_Test_Cases_EN.xlsx`; with execution status: `SHAMEL_SalesInvoice_Test_Cases_EN_executed.xlsx`.
- Specs: `Shamel/srs-si-acc-*.spec.ts`, helpers `Shamel/helpers/si-ui.ts`; report: `Shamel-test-cases/reports/sales-invoice-accounting-srs-review-report.html`.

## Hidden (red) items - first line of each red block


## Index

- Use case 1 - Chart of Accounts: page 471


# Use case 1 - Chart of Accounts

<!-- page 471 -->

**Chart of Accounts**

**Use case ID**

**1**

**Use  case**

**Chart of Accounts**

**Name**

**Descriptions**

**The user is able to view the chart of accounts.**

**Pre conditions**
- The user is logged in and has permission to access the Chart of Accounts.

**Main Flow**
- Click on Chart of Accounts from sidebar

**Components**
- Company
  - DDL
  - Displays the companies the user is authorized to access, in addition to the “All” option.
    - Note: When “All” is selected, the system displays a separate company root node for each company, with its own account tree beneath it.
  - Allows the user to select the company whose chart of accounts will be displayed.
  - Single selection
- Company Root
  - Label field
  - Displays each selected company as a separate top-level node, with its own account tree beneath it.
  - Clickable
  - When clicked,
    - The Account Tree is displayed,
    - And an action bar appears containing the following actions:
    - Add Child
      - Button
      - When clicked, it opens a dialog to create a new root-level account group under the selected company.
      - The user must specify its Root Type: Assets, Liabilities, Equity, Income, or Expenses.
      - Note: Ledger accounts cannot be created directly under the Company Root; they must be created under an account group.
    - View Ledger
      - Button
      - When clicked, it opens the General Ledger report filtered by the selected company,
- Account Tree
  - It consists of a group of Account Nodes
  - Every Account node represents an account or account group.

<!-- page 472 -->
- Each Account Node contains the following:
  - Account name
    - Label field
    - Displays the name of the account or account group.
  - Folder Icon
    - Icon (read only)
    - Indicates an account group that can be expanded or collapsed to show or hide its child accounts.
  - Account Balance
    - Label field
    - Displays the account balance.
    - Note: For a group account, the balance reflects its descendant ledger accounts.
    - Note: If the account currency differs from the company currency, the system displays the balance in both currencies, with the corresponding currency code beside each amount.
  - Cr / Dr
    - Label field
    - Indicates whether the displayed balance is debit (Dr) or credit (Cr).
- When the user selects the Account Node
  - If the Account Node is “Account Group”
    - The system displays the child accounts that belong to that group
    - Note: Clicking a group node toggles its expanded or collapsed state and displays the following actions:
      - Open
        - Button
        - When clicked, it opens the selected account form, allowing the user to review and edit permitted account details.
      - Delete
        - Button
        - When clicked, it deletes the selected account after confirmation, subject to user permissions and system validation.
        - Note: The system prevents deletion if the account contains child accounts, has existing General Ledger entries, or is referenced by records that prevent deletion.
        - Note: The Delete action is not displayed for the five predefined root accounts.
      - Add Child
        - Button
        - When clicked, it opens a dialog to create a child account under the selected group.
        - Note: The new account can be a group or a ledger account.
      - View Ledger

<!-- page 473 -->
          - Button
          - When clicked, it opens the General Ledger report filtered by the selected company and account, including descendant ledger accounts
      - Note: For the five predefined root accounts, Open displays the account details in read-only mode. Editing and deletion are not permitted.
    - If the Account Node is “Ledger Account”
      - The system displays the following actions:
        - Open
          - Button
          - When clicked, it opens the selected account form, allowing the user to review and edit permitted account details.
        - Delete
          - Button
          - When clicked, it deletes the selected account after confirmation, subject to user permissions and system validation
          - Note: The system prevents deletion if the account has existing General Ledger entries, or is referenced by records that prevent deletion.
        - View Ledger
          - Button
          - When clicked, it opens the General Ledger report filtered by the selected company and account
      - Note: A ledger account does not contain child accounts and does not display the Add Child action
- Note:
  - There are five predefined Group Accounts configured by the system.
  - These accounts cannot be edited or deleted. They are: Account Group

**Description**

**Assets - األصول**

**Groups accounts representing resources owned or controlled by the**

**company, such as cash, receivables, inventory, and fixed assets.**

**Liabilities - اللتزامات**

**Groups accounts representing amounts owed by the company, such**

**as payables, loans, and accrued expenses.**

**Equity - حقوق الملكية**

**Groups accounts representing the owners’ interest in the company,**

**including capital, reserves, and retained earnings.**

**Income - اليرادات**

**Groups accounts representing revenue earned from the company’s**

**business activities and other sources of income.**

**Expenses - المصروفات**

**Groups accounts representing costs incurred by the company, such**

<!-- page 474 -->

**as salaries, rent, and operating expenses.**
- Fixed Page Actions
  - It contains the following actions:
    - Expand All
      - Button
      - When clicked, it expands all account groups in the tree to display their child accounts
    - Collapse All
      - Button
      - When clicked, it collapses all account groups in the tree to hide their child accounts

**Post**
- The account trees for the selected company or companies are displayed, and the user

**Conditions**

**can access the permitted actions for the selected node.**

<!-- TEST CASES -->

# Test cases - Chart of Accounts tree (executed 2026-11-30 on test.hr.azzrk.com)

> 30 cases: 15 passed, 15 failed. Specs: `Shamel/coa-d-tree.spec.ts` (D), `Shamel/coa-b-details.spec.ts` (B02, B10).

| ID | Test case (expected behaviour) | Result | Bug |
|---|---|---|---|
| COA-TC-D01-1 | Chart of Accounts opens from the sidebar | Passed |  |
| COA-TC-D01-3 | Company list offers the companies of the user | Passed |  |
| COA-TC-D01-4 | Company list offers the "All" option | FAILED | COA-05 |
| COA-TC-D01-6 | The company is shown as the top node with its tree beneath it | FAILED | COA-04 |
| COA-TC-D01-7 | Expand All button | FAILED | COA-06 |
| COA-TC-D01-8 | Collapse All button | FAILED | COA-06 |
| COA-TC-D01-9 | Group accounts carry an expand / collapse icon | Passed |  |
| COA-TC-D01-10 | The five predefined root groups exist (Assets, Liabilities, Equity, Income, Expenses) | Passed |  |
| COA-TC-D01-11 | Each node shows the account balance | FAILED | COA-01 |
| COA-TC-D01-12 | Each balance shows Dr / Cr | FAILED | COA-01 |
| COA-TC-D01-13 | Changing the company shows that company tree | Passed |  |
| COA-TC-D02-1 | Expand icon shows the children | Passed |  |
| COA-TC-D02-2 | Clicking again collapses them | Passed |  |
| COA-TC-D02-3 | Clicking a group node expands it and shows its actions (stays on the tree) | FAILED | COA-03 |
| COA-TC-D02-4 | Group node actions: Open, Delete, Add Child, View Ledger | FAILED | COA-02 |
| COA-TC-D02-5 | Ledger node actions: Open, Delete, View Ledger | FAILED | COA-02 |
| COA-TC-D02-6 | Ledger node has no expand icon / Add Child | Passed |  |
| COA-TC-D02-7 | A ledger can be opened from the tree (account form) | Passed |  |
| COA-TC-D02-9 | New accounts appear under their parent with number and name | Passed |  |
| COA-TC-D03-4 | Ledger node shows the new balance (500.00 Dr) | FAILED | COA-01 |
| COA-TC-D03-5 | Credit account shows the balance as Cr | FAILED | COA-01 |
| COA-TC-D03-6 | Group balance equals the total of its ledgers | FAILED | COA-01 |
| COA-TC-D03-7 | Foreign currency account shows both currencies with codes | FAILED | COA-01 |
| COA-TC-D07-5 | The tree marks the disabled account | Passed |  |
| COA-TC-B02-4 | Chart of Accounts opens the tree | Passed |  |
| COA-TC-B02-5 | The opened account is visible and highlighted in the tree | Passed |  |
| COA-TC-B10-1 | Root account opens read-only with a notice | Passed |  |
| COA-TC-B10-2 | Root account switches are disabled | Passed |  |
| COA-TC-B10-3 | Delete is not displayed for a root account | FAILED | COA-07 |
| COA-TC-B10-4 | Editing actions are not offered for a root account | FAILED | COA-07 |
