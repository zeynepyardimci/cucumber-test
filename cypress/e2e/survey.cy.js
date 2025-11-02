import { createStyledContainer, createTable, createRow, appendEmptyRow, render } from '../support/utils';

describe('Surveys API Test', () => {
  const baseUrl = 'http://localhost:3000';
  const endpoint = '/api/v1/surveys';

  it('should return 200 and visually display surveys', () => {
    cy.request(baseUrl + endpoint).then((response) => {
      expect(response.status).to.eq(200);
      const surveys = response.body;

      cy.document().then((doc) => {
        const container = createStyledContainer(doc, '🧩 Surveys API Response');
        const table = createTable(doc, ['ID', 'Title', 'Description', 'Created At']);

        if (Array.isArray(surveys) && surveys.length > 0) {
          surveys.forEach((s) => {
            const row = createRow(doc, [
              s.id,
              s.title || '-',
              s.description || '-',
              // Tarih formatlamasını düzelttim
              s.created_at ? new Date(s.created_at).toLocaleString() : '-', 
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
      cy.get('h2').should('contain', 'Surveys API Response');
      
      // 2. Videoda tablonun görünmesi için 2 saniye bekle
      cy.wait(2000);

      // 3. Tablonun kendisinin de görünür olduğunu doğrula
      cy.get('table').should('be.visible');

      // 4. Testin bittiğini göstermek için 1 saniye daha bekle
      cy.wait(1000);
    });
  });
});