import { test, expect } from "@playwright/test";

test("modal de novo agendamento", async ({ page }) => {
  await page.goto("http://localhost:5173/");

  await page.getByRole("button", { name: "+ Novo agendamento" }).click();

  const modalTitulo = page.getByRole("heading", { name: "Novo agendamento" });
  await expect(modalTitulo).toBeVisible();
  await expect(page.getByLabel("Cliente")).toBeVisible();
  await expect(page.getByLabel("Serviço")).toBeVisible();
  await expect(page.getByRole("button", { name: "Agendar" })).toBeVisible();

  await page.getByRole("button", { name: "Fechar" }).click();
  await expect(modalTitulo).toHaveCount(0);
});
