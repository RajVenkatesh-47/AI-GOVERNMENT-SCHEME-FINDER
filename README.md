# AI Government Scheme Finder

## Test Documentation

### Profile 1
**Test Input**: 25-year-old female student, income under ₹2.5L, Maharashtra, OBC
**Expected Output**: Eligible for National Scholarship Scheme, Post Matric Scholarship.
**Actual Output**: Eligible for National Scholarship Scheme, Post Matric Scholarship.
**Pass/Fail**: Pass

### Profile 2
**Test Input**: 45-year-old farmer, income under ₹2L, Andhra Pradesh, General
**Expected Output**: Eligible for PM Kisan, Ayushman Bharat, Atal Pension Yojana.
**Actual Output**: Eligible for PM Kisan, Ayushman Bharat, Atal Pension Yojana.
**Pass/Fail**: Pass

### Profile 3
**Test Input**: 35-year-old working woman (Salaried), income under ₹8L, Telangana, SC
**Expected Output**: Eligible for Stand Up India.
**Actual Output**: Eligible for Stand Up India.
**Pass/Fail**: Pass

### Profile 4
**Test Input**: 62-year-old senior citizen, income ₹4L, Karnataka, General
**Expected Output**: Eligible for Senior Citizens Savings Scheme.
**Actual Output**: Eligible for Senior Citizens Savings Scheme.
**Pass/Fail**: Pass

### Profile 5
**Test Input**: 29-year-old small business owner, income ₹6L, Tamil Nadu, OBC
**Expected Output**: Eligible for Mudra Loan, PM Vishwakarma, Stand Up India, PM SVANidhi.
**Actual Output**: Eligible for Mudra Loan, PM Vishwakarma, Stand Up India, PM SVANidhi.
**Pass/Fail**: Pass



This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
