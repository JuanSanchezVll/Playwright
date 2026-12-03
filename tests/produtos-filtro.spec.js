import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Produtos" }).click();
});

test("busca por nome ignora maiusculas e espacos", async ({ page }) => {
  const buscaInput = page.getByPlaceholder("Buscar produto...");
  const linhas = page.locator("table tbody tr");

  await buscaInput.fill("  shampoo  ");

  await expect(linhas).toHaveCount(1);
  await expect(linhas.first().locator("td").first()).toHaveText(
    /Shampoo/i
  );
});

test("filtro por categoria retorna apenas itens da categoria", async ({ page }) => {
  const filtroCategoria = page.locator('div[class*="filtros"] select');
  const linhas = page.locator("table tbody tr");
  const categorias = page.locator("table tbody tr td:nth-child(2)");

  await filtroCategoria.selectOption("Unhas");

  await expect(linhas).toHaveCount(2);
  await expect(categorias).toHaveText(["Unhas", "Unhas"]);
});

test("combinacao de busca e categoria", async ({ page }) => {
  const filtroCategoria = page.locator('div[class*="filtros"] select');
  const buscaInput = page.getByPlaceholder("Buscar produto...");
  const linhas = page.locator("table tbody tr");

  await filtroCategoria.selectOption("Unhas");
  await buscaInput.fill("Base");

  await expect(linhas).toHaveCount(1);
  await expect(linhas.first().locator("td").first()).toHaveText(
    "Base fortalecedora"
  );
});

test("contador de produtos reflete o filtro aplicado", async ({ page }) => {
  const filtroCategoria = page.locator('div[class*="filtros"] select');
  const contador = page.getByText(/produto\(s\) cadastrado\(s\)/i);

  await filtroCategoria.selectOption("Unhas");

  await expect(contador).toHaveText("2 produto(s) cadastrado(s)");
});

test("mostra mensagem e tabela vazia quando nao ha resultados", async ({ page }) => {
  const buscaInput = page.getByPlaceholder("Buscar produto...");
  const linhas = page.locator("table tbody tr");
  const mensagem = page.getByText(
    "Nenhum produto encontrado para os filtros aplicados."
  );

  await buscaInput.fill("zzz");

  await expect(mensagem).toBeVisible();
  await expect(linhas).toHaveCount(0);
});

test("limpar filtros so aparece com filtro ativo e restaura lista", async ({
  page,
}) => {
  const filtroCategoria = page.locator('div[class*="filtros"] select');
  const buscaInput = page.getByPlaceholder("Buscar produto...");
  const linhas = page.locator("table tbody tr");
  const limpar = page.getByRole("button", { name: "Limpar filtros" });

  await expect(linhas.first()).toBeVisible();
  const totalInicial = await linhas.count();
  await expect(limpar).toHaveCount(0);

  await buscaInput.fill("shampoo");
  await expect(limpar).toBeVisible();

  await limpar.click();

  await expect(buscaInput).toHaveValue("");
  await expect(filtroCategoria).toHaveValue("Todas");
  await expect(linhas).toHaveCount(totalInicial);
});
