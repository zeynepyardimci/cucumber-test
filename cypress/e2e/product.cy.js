import { createStyledContainer, createTable, createRow, appendEmptyRow, render } from '../support/utils';

describe('Products API Test', () => {
  const baseUrl = 'http://localhost:3000';
  const endpoint = '/api/v1/products';

  it('should return 200 and visually display products', () => {
    cy.request(baseUrl + endpoint).then((response) => {
      expect(response.status).to.eq(200);
      const products = response.body;

      cy.document().then((doc) => {
        const container = createStyledContainer(doc, '🛒 Products API Response');
        const table = createTable(doc, ['ID', 'Name', 'Price', 'Created At']);

        if (Array.isArray(products) && products.length > 0) {
          products.forEach((p) => {
            const row = createRow(doc, [
              p.id,
              p.name || '-',
              p.price || '-', // Fiyatı doğrudan göster
              p.created_at ? new Date(p.created_at).toLocaleString() : '-', // Tarih formatlamasını düzelttim
            ]);
            table.appendChild(row);
          });
        } else {
          appendEmptyRow(doc, table, 4);
        }

        container.appendChild(table);
        render(doc, container);
      });

      // --- VİDEO İÇİN BEKLEMELER EKLENDİ ---
      // (cy.document() bloğundan sonra)

      // 1. Render edilen başlığın görünür olmasını bekle
      cy.get('h2').should('contain', 'Products API Response');
      
      // 2. Videoda tablonun görünmesi için 2 saniye bekle
      cy.wait(2000);

      // 3. Tablonun kendisinin de görünür olduğunu doğrula
      cy.get('table').should('be.visible');

      // 4. Testin bittiğini göstermek için 1 saniye daha bekle
      cy.wait(1000);
    });
  });
});