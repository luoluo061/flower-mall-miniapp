# flower-mall-miniapp

Single-merchant standard mall WeChat mini program frontend.

## Backend Contract

- only backend: `E:\flower-sharing`
- contract doc: `E:\flower-sharing\docs\integration\frontend-parallel-development-contract.md`
- do not re-implement backend business rules for product, order, transaction, member, points, or coupon

## Scope

Phase 1 includes:

- unified API layer
- login shell
- home
- category
- product list
- product detail
- cart
- order confirm
- order center
- refund request
- member
- points
- coupon
- payment submit placeholder
- payment result placeholder

Excluded:

- courses
- community
- credit mall purchase
- promotion and rebate
- flower-only delivery configuration

## Structure

- `src/api`
- `src/pages`
- `src/components`
- `src/store`
- `src/utils`
- `src/types`
- `src/constants`
- `tests`

## Notes

- Native WeChat mini program + TypeScript.
- Main navigation: `home / category / cart / mine`.
- Login is wired for `/auth/applet/login` and supports a development mock fallback.
- Payment is intentionally left as an integration placeholder in Phase 1.
