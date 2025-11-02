import { createStyledContainer, createTable, createRow, appendEmptyRow, render } from '../support/utils';

describe('Users API Test', () => {
  const baseUrl = 'http://localhost:3000';
  const endpoint = '/api/v1/users';

  it('should return 200 and visually display users', () => {
    cy.request(baseUrl + endpoint).then((response) => {
      expect(response.status).to.eq(200);
      const users = response.body;

      cy.document().then((doc) => {
        const container = createStyledContainer(doc, '🧍 Users API Response');
        // Modelinizde 'name' alanı olmayabilir, 'username' veya başka bir alan olabilir.
        // Gerekirse 'Name' başlığını ve 'u.name' alanını güncelleyin.
        const table = createTable(doc, ['ID', 'Name', 'Email', 'Created At']);

        if (Array.isArray(users) && users.length > 0) {
          users.forEach((u) => {
            const row = createRow(doc, [
              u.id,
              u.name || '-', // Modelinize göre burası 'u.username' olabilir
              u.email || '-',
              // Tarih formatlamasını düzelttim
              u.created_at ? new Date(u.created_at).toLocaleString() : '-',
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
      cy.get('h2').should('contain', 'Users API Response');
      
      // 2. Videoda tablonun görünmesi için 2 saniye bekle
      cy.wait(2000);

      // 3. Tablonun kendisinin de görünür olduğunu doğrula
      cy.get('table').should('be.visible');

      // 4. Testin bittiğini göstermek için 1 saniye daha bekle
      cy.wait(1000);
    });
  });
});