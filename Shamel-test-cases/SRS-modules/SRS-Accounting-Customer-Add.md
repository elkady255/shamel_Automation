# SRS Azzrk SHAMEL - Accounting module V1.0 - Part: Customer (list pop-up and Add Customer)

> Extract of `SRS-Azzrk-Shamel-Accounting-V.1.0.pdf` (PDF pages 26-38). The PDF is the source of truth.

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

- Use case 1 - Customer List: page 26
- Use case 2 - Details Tab: page 33


# Use case 1 - Customer List

<!-- page 26 -->

**Customer.................................................................................................................................................. 0**

**Customer List.....................................................................................................................................................0**

**Add Customer..........................................................................................................................7**

**Details Tab......................................................................................................................... 7**

**Customer Details................................................................................................................... 13**

**Details Tab....................................................................................................................... 13**

**All Activities Tab...............................................................................................................18**

**Contacts & Addresses Tab...............................................................................................24**

**Notes Tab.........................................................................................................................33**

**Tasks Tab.........................................................................................................................35**

**Communication Tab......................................................................................................... 40**

**Accounting Tab................................................................................................................ 42**

**Transactions Tab..............................................................................................................59**

**Connections Tab.............................................................................................................. 63**

**Customer**

**Customer List**

**Use case ID**

**1**

**Use  case**

**Customer List**

**Name**

**Descriptions**

**The user is able to view the list of Customers.**

**Pre conditions**
- Click on CRM from sidebar
- Click on Customer from sidebar

**Main Flow**

**-**

**Components**
- Add Customer
  - Button
  - For adding a new Customer
  - When clicked, a pop up appears containing the following fields:
    - Series
      - DDL

<!-- page 27 -->
  - Displays all series added to Customer doctype
  - Mandatory.
  - Single selection
  - If the field is left empty an error message appears.
- Customer Name
  - Text input field
  - For entering the Customer name
  - Note: it’s fetched from the source doctype (Lead / Opportunity) and it can be edited without affecting in the source doctype (Lead / Opportunity)
  - Mandatory.
  - Accepts letters, numbers, and special characters.
  - Minimum length: 2 characters.
  - Maximum length: 100 characters.
  - Once the maximum limit is reached, further input will be prevented.
  - An error message will appear if the entered text is less than the minimum length.
  - if the field is left empty an error message appears
- Customer Group
  - Searchable DDL
  - Link “Customer Group” doctype
  - Single selection
  - Mandatory
  - If the field is left empty an error message appears.
  - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Source
  - Case 1
    - If the customer is created from a Lead or Opportunity
      - The Source Field shall be read-only and it can’t be edited
  - Case 2
    - If the customer is created manually from the customer list view, not from a Lead or Opportunity
      - The Source field shall be editable allowing the user to select the source as follows:
        - Searchable DDL
        - Link “Lead Source” doctype
        - Single selection
        - Mandatory
        - If the field is left empty an error message appears.
        - Note: it contains a predefined values:
          - Social Media
          - Store Visit
          - Referred

<!-- page 28 -->
        - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Entity
  - Case 1
    - If the customer is created from a Lead or Opportunity
      - The Entity Field shall be read-only and it can’t be edited
      - And it’s fetched from the “Entity” of the source doctype (Lead / Opportunity)
  - Case 2
    - If the customer is created manually from the customer list view, not from a Lead or Opportunity
      - The Entity field shall be editable allowing the user to select the source as follows:
        - DDL
        - To select the customer entity
        - It contains the following values:
          - Empty
          - Person
          - Organization
        - Single selection
        - Mandatory
        - If the field is left empty an error message appears.
- Organization
  - Case 1
    - If the customer is created from a Lead or Opportunity
      - The Organization Field shall be read-only and it can’t be edited
      - And it’s fetched from the “Organization” of the source doctype (Lead / Opportunity)
  - Case 2
    - If the customer is created manually from the customer list view, not from a Lead or Opportunity
      - The Organization field shall be editable allowing the user to select the source as follows:
        - Searchable DDL
        - Link “Organization” doctype
        - Single selection
        - Mandatory
        - If the field is left empty an error message appears.
        - Note: it’s displayed only when the Entity is set to “Organization”
        - Note: the field shall be implemented as a

<!-- page 29 -->

**searchable DDL (autocomplete), allowing the**

**user to search and select from a predefined**

**list of values.**
- Closing Date
  - Case 1
    - If the customer is created from a Lead or Opportunity
      - The Closing Date Field shall be read-only and it can’t be edited
      - And it’s fetched from the “Closing date” of the source doctype (Lead / Opportunity)
  - Case 2
    - If the customer is created manually from the customer list view, not from a Lead or Opportunity
      - The Closing Date field shall be editable allowing the user to select the Closing Date as follows:
        - Date calendar picker
        - To select the customer’s closing date
        - Mandatory
        - If the field is left empty, an error message will appear
- Account Manager
  - Searchable DDL
  - Link “Employee” doctype
  - Single selection
  - Optional
  - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Origin Information
  - It contains the following fields:
    - Company
      - Searchable DDL
      - Link “Company” doctype
      - Mandatory
      - Single Selection
      - If the field is left empty an error message appears.
      - Note: it’s auto fetched from the company to which the owner belongs
      - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values
- Save
  - Button
  - When clicked,
    - If all required data is entered correctly and completely:
      - The Customer is successfully saved
      - And added to the Customer List

<!-- page 30 -->
        - If incorrect or incomplete data is entered:
          - A validation error message is displayed for each invalid field.
        - The Customer is automatically assigned to the user who created it.
    - Open full form
      - Button
      - When clicked, the user will be redirected to the “Add Customer” screen.
- Customer List
  - A table contain the following columns:
    - Checkbox icon
      - Multi selection
    - Customer ID
      - It displays the Customer ID
      - Clickable
      - When clicked, the user is navigated to the “Customer Details” screen.
    - Customer Name
      - It displays the Customer name
    - Customer Group
      - It displays the Customer group
    - Entity
      - Displays the entity of the customer
    - Territory
      - Displays the territory of the customer
    - Last Purchase
      - Displays the customer’s latest of submitted sales orders and sales invoice (that is not linked to an order) date
    - View Icon
      - Icon
      - To view Customer quick details
      - When clicked, a pop up appears containing the following fields:
        - Customer Name
          - Label field (read only)
          - Displays the customer name
        - Primary Contact
          - Label field (read only)
          - Displays the primary Contact of the customer
        - Primary Address
          - Label field (read only)
          - Displays the primary address of the customer
        - Closing Date
          - Label field (read only)
          - Displays the customer’s closing date
        - Entity
          - Label field (read only)

<!-- page 31 -->
  - Displays the customer’s entity
  - It displays one of the following values:
    - Empty
    - Person
    - Organization
- Source
  - Label field (read only)
  - Displays the customer’s source
  - It displays one of the following values:
    - Social Media
    - Store Visit
    - Referred
- Tags
  - Label field (read only)
  - Displays the tags added to the customer if exist
- Next Task
  - Label field (read only)
  - Displays the next task related to the selected customer if exist
  - It displays the following data:
    - The activity type (Task)
    - Due Date & time
    - Assigned users
    - The creator of the task
    - The task details
    - The task status
      - It displays one of the following values:
        - Not Completed
        - Overdue
        - Completed
    - Files attached
  - Note: if no tasks exist, the following message is displayed
    - “No Upcoming Task”
- Latest Activity
  - Label field (read only)
  - Displays the latest activity related to the selected customer if exist
  - It displays the following data:
    - The activity type
    - Date & time
    - The creator of the activity
    - The activity details
    - Files attached
  - Note: if no Activities exist, the following message is displayed

<!-- page 32 -->
            - “No Activities Yet”
        - Open Customer Details
          - Button
          - When clicked, the user is navigated to the “Customer Details” screen.
- Note: when a Customer is selected , an action bar appears showing the following actions:
  - Edit
    - Button
    - When clicked , a popup appears containing the following fields.
      - Field
        - DDL
        - To select the field you want to edit
        - Link “Customer ” doctype
        - Single selection
        - Mandatory
      - Value
        - Dynamic field
        - Based on the selected option from the first dropdown field, the second field shall :
          - Dynamically change it’s input type
          - Be marked as either mandatory
          - Or optional
          - Apply the corresponding validation rules
      - Update (button)
        - Button
        - When clicked,
          - If all required data is entered correctly and completely:
            - The Customer is successfully updated.
  - Export
  - Assign to
  - Clear assignment
  - Add tags
  - Print
  - Delete
    - When clicked,
      - A confirmation message is displayed to the user whether they want to delete this Customer
      - Upon clicking the “Yes” button:
        - if the Customer is linked to other transactions,
          - a message is displayed informing the user that the linked transactions must be deleted before the Customer can be deleted.
          - The warning message displays the linked doctypes as hyperlinks; they are redirected to the corresponding doctype.
        - If the Customer isn’t linked to another doctype

# Use case 2 - Details Tab

<!-- page 33 -->
    - The Customer is deleted successfully.

**Post**
- Ability to add and view Customer details.

**Conditions**
- Ability to Edit , Export , Assign to, Clear Assignment , Add Tags , Print , Delete Add Customer Details Tab

**Use case ID**

**2**

**Use case Name  Details Tab**

**Descriptions**

**The user can add a new Customer.**

**Pre conditions**
- Click on CRM from sidebar
- Click on Opportunity from sidebar
- Click on “Add Opportunity” button

**Main Flow**

**-**

**Components**
- Series
  - DDL
  - Displays all series added to Customer doctype
  - Mandatory.
  - Single selection
  - If the field is left empty an error message appears.
- Customer Name
  - Text input field
  - For entering the Customer name
  - Note: it’s fetched from the source doctype (Lead / Opportunity) and it can be edited without affecting in the source doctype (Lead / Opportunity)
  - Mandatory.
  - Accepts letters, numbers, and special characters.
  - Minimum length: 2 characters.
  - Maximum length: 100 characters.
  - Once the maximum limit is reached, further input will be prevented.
  - An error message will appear if the entered text is less than the minimum length.
  - if the field is left empty an error message appears
- Customer Group
  - Searchable DDL
  - Link “Customer Group” doctype
  - Single selection
  - Mandatory

<!-- page 34 -->
  - If the field is left empty an error message appears.
  - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Source
  - Case 1
    - If the customer is created from a Lead or Opportunity
      - The Source Field shall be read-only and it can’t be edited
      - And it’s fetched from the “Source” of the source doctype (Lead / Opportunity)
  - Case 2
    - If the customer is created manually from the customer list view, not from a Lead or Opportunity
      - The Source field shall be editable allowing the user to select the source as follows:
        - Searchable DDL
        - Link “Lead Source” doctype
        - Single selection
        - Mandatory
        - If the field is left empty an error message appears.
        - Note: it contains a predefined values:
          - Social Media
          - Store Visit
          - Referred
        - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Entity
  - Case 1
    - If the customer is created from a Lead or Opportunity
      - The Entity Field shall be read-only and it can’t be edited
      - And it’s fetched from the “Entity” of the source doctype (Lead / Opportunity)
  - Case 2
    - If the customer is created manually from the customer list view, not from a Lead or Opportunity
      - The Entity field shall be editable allowing the user to select the source as follows:
        - DDL
        - To select the customer entity
        - It contains the following values:
          - Empty
          - Person
          - Organization
        - Single selection
        - Mandatory
        - If the field is left empty an error message appears.
- Organization

<!-- page 35 -->
  - Case 1
    - If the customer is created from a Lead or Opportunity
      - The Organization Field shall be read-only and it can’t be edited
      - And it’s fetched from the “Organization” of the source doctype (Lead / Opportunity)
  - Case 2
    - If the customer is created manually from the customer list view, not from a Lead or Opportunity
      - The Organization field shall be editable allowing the user to select the source as follows:
        - Searchable DDL
        - Link “Organization” doctype
        - Single selection
        - Mandatory
        - If the field is left empty an error message appears.
        - Note: it’s displayed only when the Entity is set to “Organization”
        - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Closing Date
  - Case 1
    - If the customer is created from a Lead or Opportunity
      - The Closing Date Field shall be read-only and it can’t be edited
      - And it’s fetched from the “Closing date” of the source doctype (Lead / Opportunity)
  - Case 2
    - If the customer is created manually from the customer list view, not from a Lead or Opportunity
      - The Closing Date field shall be editable allowing the user to select the Closing Date as follows:
        - Date calendar picker
        - To select the customer’s closing date
        - Mandatory
        - If the field is left empty, an error message will appear.
- Territory
  - Searchable DDL
  - Link “Territory” doctype
  - Single selection
  - Optional
  - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Gender
  - DDL
  - To select the customer’s gender
    - It contains the following values:
      - Male

<!-- page 36 -->
      - Female
    - Single selection
    - Mandatory
    - If the field is left empty an error message appears.
    - Note: it’s fetched from the source doctype (Lead)
- Account Manager
  - Searchable DDL
  - Link “Employee” doctype
  - Single selection
  - Optional
  - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Mark Segment
  - Searchable DDL
  - Link “Mark Segment” doctype
  - Single selection
  - Optional
  - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Industry
  - Searchable DDL
  - Link “Industry Type” doctype
  - Single selection
  - Optional
  - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
- Website
  - Text input field
  - To enter the customer’s official website URL for reference purposes
  - Optional
  - Accepts a valid URL format.
  - Accepts letters, numbers, and special characters.
  - Minimum length: 2 characters.
  - Maximum length: 100 characters.
  - Once the maximum limit is reached, further input will be prevented.
  - An error message will appear if the entered text is less than the minimum length.
  - An error message will appear if invalid data is entered.
- Additional Details
  - Text input field
  - For adding additional details of the customer
  - Optional
  - Accepts letters, numbers, and special characters.
  - Minimum length: 2 characters.
  - Maximum length: 100 characters.
  - Once the maximum limit is reached, further input will be prevented.
  - An error message will appear if the entered text is less than the minimum length.
- Last Purchase

<!-- page 37 -->
  - Label field (read only)
  - Displays the latest of submitted sales orders and sales invoices (that is not linked to an order) date
  - Note:
    - it’s fetched from the latest submitted sales invoice associated with this customer
    - It is displayed only when there is a submitted sales invoice associated with the customer
- Origin Information
  - It contains the following fields:
    - Company
      - Searchable DDL
      - Link “Company” doctype
      - Mandatory
      - Single Selection
      - If the field is left empty an error message appears.
      - Note: it’s auto fetched from the company to which the owner belongs
      - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
    - Created By
      - Label field (read only)
      - Displays the name of the user who created this opportunity
      - It displays the User ID + User Name
      - Clickable
      - When clicked, it navigates the user to the “User Details” screen
      - Note: it’s displayed only after clicking on “Save”
    - Creation Date
      - Label field (read only)
      - Displays the creation date of the opportunity
      - Note: it’s displayed only after clicking on “Save”
- Supplier Numbers
  - A table contain the following columns:
    - Checkbox icon
      - Multi selection
    - No.
      - Displays the ordering of items in the table
    - Company
      - Searchable DDL
      - Link “Company” doctype
      - Single selection
      - Optional
      - Note: the field shall be implemented as a searchable DDL (autocomplete), allowing the user to search and select from a predefined list of values.
    - Supplier Number

<!-- page 38 -->
  - Text input field
  - To specify the supplier reference number assigned by this customer to the selected company in the customer’s own system
  - Optional
  - Accepts letters, numbers, and special characters.
  - Minimum length: 2 characters.
  - Maximum length: 100 characters.
  - Once the maximum limit is reached, further input will be prevented.
  - If the entered text is less than the minimum length, an error message appears .
- Setting
  - Clickable icon
  - When clicked, a pop up appears contains the following options :
    - Rearranging table columns using drag and drop functionality.
      - Users can click and hold a column header , then drag and drop it into the desired position within the table.
    - Column width
      - Text input field
      - For entering or edit the column width
      - Accepts numbers only
      - Minimum length: 1 character.
      - Maximum length: 3 characters.
      - Default value = 3
    - Add / Remove columns
      - Button
      - For adding or removing columns from the table
      - When clicked, a pop-up appears containing all available table columns with their corresponding checkboxes.
      - These columns are: Column Name Company Supplier Number
      - Users can show or hide columns by selecting or deselecting the related checkbox.
    - “Update” button
      - Button
      - For save any changes or updates made by the user
      - When clicked, any modifications made by the user will be saved
