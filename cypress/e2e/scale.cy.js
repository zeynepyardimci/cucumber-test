import { createStyledContainer, createTable, createRow, appendEmptyRow, render } from '../support/utils';

describe('Scales API Test', () => {
  const baseUrl = 'http://localhost:3000';
  const endpoint = '/api/v1/scales';

  it('should return 200 and visually display scales', () => {
    cy.request(baseUrl + endpoint).then((response) => {
      expect(response.status).to.eq(200);
      const scales = response.body;

      cy.document().then((doc) => {
        const container = createStyledContainer(doc, '⚖️ Scales API Response');
        // 'Description' sütununu kaldırdım, modelinizde bu alan yoksa hata verebilir.
        // Eğer varsa, ['ID', 'Name', 'Description', 'Created At'] olarak geri ekleyebilirsiniz.
        const table = createTable(doc, ['ID', 'Name', 'Created At']);

        if (Array.isArray(scales) && scales.length > 0) {
          scales.forEach((s) => {
            const row = createRow(doc, [
              s.id,
              s.name || '-',
              // s.description || '-', // Bu alanı modelinize göre kaldırın veya bırakın
              s.created_at ? new Date(s.created_at).toLocaleString() : '-', // Tarih formatlamasını düzelttim
            ]);
            table.appendChild(row);
          });
        } else {
          appendEmptyRow(doc, table, 3); // Sütun sayısını 3'e düşürdüm
        }

        container.appendChild(table);
        render(doc, container);
      });

      // --- VİDEO İÇİN BEKLEMELER EKLENDİ ---
      // (cy.document() bloğundan sonra)

      // 1. Render edilen başlığın görünür olmasını bekle
      cy.get('h2').should('contain', 'Scales API Response');
      
      // 2. Videoda tablonun görünmesi için 2 saniye bekle
      cy.wait(2000);

      // 3. Tablonun kendisinin de görünür olduğunu doğrula
      cy.get('table').should('be.visible');

      // 4. Testin bittiğini göstermek için 1 saniye daha bekle
      cy.wait(1000);
    });
  });
});