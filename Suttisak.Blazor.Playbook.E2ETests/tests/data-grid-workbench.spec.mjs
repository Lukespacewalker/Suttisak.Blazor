import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const dataRoutes = [
  '/components/app-grid-shell',
  '/components/app-grid',
  '/components/app-grid-paginator',
  '/components/app-grid-property-column',
  '/components/app-grid-template-column'
];

test('AppGridShell workbench exposes runtime API metadata and paged data', async ({ page }) => {
  await page.goto('/components/app-grid-shell');

  await expect(page.getByRole('complementary', { name: 'AppGridShell controls' })).toBeVisible();
  await expect(page.getByRole('rowheader', { name: 'State', exact: true })).toBeVisible();
  await expect(page.getByRole('table', { name: 'Playbook records table' })).toBeVisible();
  await expect(page.getByText('Showing 1–3 of 6 rows', { exact: true })).toBeVisible();
  await expect(page.locator('.app-grid-paginator [aria-current="page"]')).toHaveText('1');
});

test('data grid sorting and pagination execute against the live grid', async ({ page }) => {
  await page.goto('/components/app-grid');

  const table = page.getByRole('table', { name: 'Playbook records table' });
  await expect(table.locator('tbody tr')).toHaveCount(3);
  const idSort = table.getByRole('link', { name: 'ID', exact: true });
  await expect(table.getByRole('columnheader', { name: 'Actions' }).getByRole('link')).toHaveCount(0);
  await idSort.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/[?&]sort=ID&direction=asc/);
  await expect(table.locator('tbody tr').first()).toContainText('1043');
  await idSort.click();
  await expect(table.locator('tbody tr').first()).toContainText('1048');
  await page.goBack();
  await expect(table.locator('tbody tr').first()).toContainText('1043');
  await page.goForward();
  await expect(table.locator('tbody tr').first()).toContainText('1048');
  await page.goBack();
  await page.reload();
  await expect(table.locator('tbody tr').first()).toContainText('1043');

  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.locator('.app-grid-paginator [aria-current="page"]')).toHaveText('2');
  await expect(table.locator('tbody tr').first()).toContainText('1046');
});

test('data grid search and page-size controls recompute visible data', async ({ page }) => {
  await page.goto('/components/app-grid-shell');

  await page.getByRole('searchbox', { name: 'Search records' }).fill('Wellness');
  await expect(page.getByText('2 matching records', { exact: true })).toBeVisible();
  await expect(page.getByText('Showing 1–2 of 2 rows', { exact: true })).toBeVisible();

  await page.getByLabel('Rows per page').selectOption('2');
  await expect(page.locator('.app-grid-paginator [aria-current="page"]')).toHaveText('1');
});

test('data grid exposes loading and empty states without rendering stale rows', async ({ page }) => {
  await page.goto('/components/app-grid-shell');

  await page.getByLabel('Content state').selectOption('Loading');
  await expect(page.getByText('Loading playbook records', { exact: true })).toBeVisible();
  await expect(page.getByRole('table', { name: 'Playbook records table' })).not.toBeVisible();

  await page.getByLabel('Content state').selectOption('Empty');
  await expect(page.getByText('No matching records', { exact: true })).toBeVisible();
  await expect(page.getByText('Change the search or state controls to bring records back.', { exact: true })).toBeVisible();
});

test('multiple selection replaces the regular toolbar with contextual batch actions', async ({ page }) => {
  await page.goto('/components/app-grid');

  const table = page.getByRole('table', { name: 'Playbook records table' });
  const selectionToolbar = page.getByRole('group', { name: 'Actions for selected rows' });

  await expect(page.getByText('Use row actions for one record; select rows for batch work.', { exact: true })).toBeVisible();
  await expect(selectionToolbar).not.toBeVisible();

  const rowCheckboxes = table.locator('tbody input.app-grid__checkbox[type="checkbox"]');
  await rowCheckboxes.first().check();

  await expect(selectionToolbar).toBeVisible();
  await expect(selectionToolbar.getByText('1 selected', { exact: true })).toBeVisible();
  await expect(selectionToolbar.getByRole('button', { name: 'Export selected', exact: true })).toBeVisible();
  await expect(selectionToolbar.getByRole('button', { name: 'Delete selected', exact: true })).toBeVisible();
  await expect(page.getByText('Use row actions for one record; select rows for batch work.', { exact: true })).not.toBeVisible();

  const firstRow = table.locator('tbody tr').first();
  await expect(firstRow).toHaveClass(/is-selected/);

  await page.getByRole('button', { name: 'Actions for Annual hearing surveillance', exact: true }).click();
  await page.getByRole('button', { name: 'Edit', exact: true }).click();
  await expect(selectionToolbar.getByText('1 selected', { exact: true })).toBeVisible();

  await page.getByRole('dialog', { name: 'Record editor' }).getByRole('button', { name: 'Cancel', exact: true }).click();
  await selectionToolbar.getByRole('button', { name: 'Clear selection' }).click();
  await expect(selectionToolbar).not.toBeVisible();
  await expect(firstRow).not.toHaveClass(/is-selected/);
});

test('select all is available for multiple selection', async ({ page }) => {
  await page.goto('/components/app-grid');

  const selectAll = page.getByRole('checkbox', { name: 'Select all visible rows' });
  await expect(selectAll).toBeVisible();
  await selectAll.check();

  const rows = page.locator('.component-detail__preview-frame .app-grid__table tbody tr');
  await expect(rows.first()).toHaveClass(/is-selected/);
  await expect(rows.nth(1)).toHaveClass(/is-selected/);
  await expect(rows.nth(2)).toHaveClass(/is-selected/);
  await expect(page.getByRole('group', { name: 'Actions for selected rows' }).getByText('3 selected', { exact: true })).toBeVisible();
});

test('record workflow keeps single-row and batch actions in separate scopes', async ({ page }) => {
  await page.goto('/application-shell/records');

  const table = page.getByRole('table', { name: 'Program records' });
  await expect(table).toBeVisible();
  await expect(page.getByRole('group', { name: 'Actions for selected rows' })).not.toBeVisible();

  const firstRow = table.locator('tbody tr').first();
  await firstRow.getByRole('checkbox').check();

  const selectionToolbar = page.getByRole('group', { name: 'Actions for selected rows' });
  await expect(selectionToolbar).toBeVisible();
  await expect(selectionToolbar.getByRole('button', { name: 'Delete selected', exact: true })).toBeVisible();

  await firstRow.getByRole('button', { name: /^Edit / }).click();
  await expect(selectionToolbar).toBeVisible();
});

for (const path of dataRoutes) {
  test(`data workbench has no serious or critical axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('main')).toBeVisible();

    const results = await new AxeBuilder({ page })
      .include('main')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    const blockingViolations = results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical');
    expect(blockingViolations, JSON.stringify(blockingViolations, null, 2)).toEqual([]);
  });
}
