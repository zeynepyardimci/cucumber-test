import { createStyledContainer, createTable, createRow, appendEmptyRow, render } from '../support/utils';

describe('Projects API Test', () => {
  const baseUrl = 'http://localhost:3000';
  const endpoint = '/api/v1/projects';

  it('should return 200 and visually display projects', () => {
    cy.request(baseUrl + endpoint).then((response) => {
      expect(response.status).to.eq(200);
      const projects = response.body;

      cy.document().then((doc) => {
        const container = createStyledContainer(doc, '🚀 Projects API Response');
        // Başlıkları 'Title' yerine 'Name' olarak güncelledim, modelinize daha uygun olabilir
        const table = createTable(doc, ['ID', 'Name', 'Status', 'Created At']);

        if (Array.isArray(projects) && projects.length > 0) {
          projects.forEach((p) => {
            const row = createRow(doc, [
              p.id,
              p.name || '-', // 'title' yerine 'name' kullandım
              p.status || '-',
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
      cy.get('h2').should('contain', 'Projects API Response');
      
      // 2. Videoda tablonun görünmesi için 2 saniye bekle
      cy.wait(2000);

      // 3. Tablonun kendisinin de görünür olduğunu doğrula
      cy.get('table').should('be.visible');

      // 4. Testin bittiğini göstermek için 1 saniye daha bekle
      cy.wait(1000);
    });
  });
});