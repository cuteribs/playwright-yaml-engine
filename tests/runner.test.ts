import { test, expect, Page } from 'playwright/test';
import yaml from 'js-yaml';
import fs from 'fs';

const loadYaml = path => yaml.load(fs.readFileSync(path, 'utf8'));

async function execute(page: Page, step) {
	switch (step.action) {
		case 'goto':
			await page.goto(step.url);
			break;
		case 'fill':
			await page.fill(step.selector, step.value);
			break;
		case 'click':
			await page.click(step.selector);
			break;
		case 'expect':
			switch (step.type) {
				case 'text':
					const element = await page.locator(step.selector);
					await expect(element).toHaveText(step.value);
					break;
			}
			break;
		default:
			throw new Error(`Unknown action: ${step.action}`);
	}
}

test.describe('yidianzizun.yaml', () => {
	const testCases = loadYaml('tests/yidianzizun.yaml');

	for (const testCase of testCases.tests) {
		test(testCase.name, async ({ page }) => {
			for (const step of testCase.steps) {
				await execute(page, step);
			}
		});
	}
});
