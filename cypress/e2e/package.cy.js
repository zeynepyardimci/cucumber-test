import {
  createStyledContainer,
  createTable,
  createRow,
  appendEmptyRow,
  render
} from '../support/utils';

describe('Packages API Test', () => {
  const baseUrl = 'http://localhost:3000';
  const endpoint = '/api/v1/packages';

  it('should return 200 and visually display package list', () => {
    cy.request(baseUrl + endpoint).then((response) => {
      expect(response.status).to.eq(200);
      const packages = response.body;

      cy.document().then((doc) => {
        // 1. Ana konteyneri ve başlığı oluştur
        const container = createStyledContainer(doc, '📦 Packages API Response');

        // 2. Tabloyu ve başlık satırını oluştur
        const table = createTable(doc, ['ID', 'Name', 'Description', 'Created At']);

        // 3. Verileri tabloya ekle
        if (Array.isArray(packages) && packages.length > 0) {
          packages.forEach((p) => {
            // Hücre verilerini bir dizi olarak hazırla
            const row = createRow(doc, [
              p.id,
              p.name || '(No Name)',
              p.description || '-',
              p.created_at ? new Date(p.created_at).toLocaleString() : '-'
            ]);
            table.appendChild(row);
          });
        } else {
          // 'appendEmptyRow' fonksiyonu ile boş satır ekle
          appendEmptyRow(doc, table, 4);
        }
        // 4. Tabloyu konteynere ekle ve 'render' ile ekrana bas
        container.appendChild(table);
        render(doc, container);
      });

      // --- VİDEO İÇİN BEKLEMELER EKLENDİ ---
      // (cy.document() bloğundan sonra, cy.request() bloğunun içinde)

      // 1. Render edilen başlığın görünür olmasını bekle
      cy.get('h2').should('contain', 'Packages API Response');
      
      // 2. Videoda tablonun görünmesi için 2 saniye bekle
      cy.wait(2000);

      // 3. Tablonun kendisinin de görünür olduğunu doğrula
      cy.get('table').should('be.visible');

      // 4. Testin bittiğini göstermek için 1 saniye daha bekle
      cy.wait(1000);
    });
  });
});