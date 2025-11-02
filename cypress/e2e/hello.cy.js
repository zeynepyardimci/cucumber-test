import {
  createStyledContainer,
  createTable,
  createRow,
  // appendEmptyRow, // Bu testte kullanılmadı
  render
} from '../support/utils';

describe('Hello Test', () => {
  // Bu test artık 'utils' fonksiyonlarının 
  // çalıştığını göstermek için kullanılıyor.
  it('should display a custom "Hello" message using utils', () => {
    
    // cy.document() ile Cypress'in kontrol ettiği boş belgeye eriş
    cy.document().then((doc) => {
      
      // 1. utils'den ana konteyneri oluştur
      const container = createStyledContainer(doc, '👋 Hello Utils Test');

      // 2. utils'den bir tablo oluştur
      const headers = ['Test Tipi', 'Mesaj'];
      const table = createTable(doc, headers);

      // 3. utils'den bir satır oluştur
      const cells = ['Demo Video', 'Bu bir Cypress Utils testidir!'];
      const row = createRow(doc, cells);

      // 4. Parçaları birleştir
      table.appendChild(row);
      container.appendChild(table);

      // 5. utils'den 'render' fonksiyonu ile ekrana bas
      render(doc, container);
    });

    // --- VİDEO İÇİN BEKLEMELER ---

    // 1. Render edilen başlığın görünür olduğunu doğrula
    // Bu, Cypress'i render bitene kadar bekletir.
    cy.get('h2').should('contain', 'Hello Utils Test');
    
    // 2. Videoda 1 saniye bekle
    cy.wait(1000);

    // 3. Tablo hücresinin de görünür olduğunu doğrula
    cy.get('td').should('contain', 'Bu bir Cypress Utils testidir!');
    
    // 4. Videoda testin bittiğini göstermek için 1.5 saniye daha bekle
    cy.wait(1500);
  });
});
