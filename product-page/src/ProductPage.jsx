import React from "react";
import "./ProductPage.css";

const featuresData = [
  { id: 1, title: "Регулювання висоти", desc: "Електропривід від 60 до 120 см" },
  { id: 2, title: "Бездротова зарядка",  desc: "Qi 15W, вбудовано у стільницю" },
  { id: 3, title: "Голосове керування",  desc: "Сумісність з Alexa та Google" },
  { id: 4, title: "Розумна пам'ять",     desc: "4 профілі висоти під кожного користувача" },
  { id: 5, title: "Аналітика роботи",    desc: "Трекер часу сидіння і стояння" },
  { id: 6, title: "USB-хаб 4-в-1",       desc: "2×USB-A та 2×USB-C порти" },
];

function Feature({ title, desc }) {
  return (
    <div className="feature-card">
      <p className="feature-title">{title}</p>
      <p className="feature-desc">{desc}</p>
    </div>
  );
}

function Features({ features }) {
  return (
    <div className="features-wrapper">
      <h3 className="section-label">Можливості продукту</h3>
      <div className="features-grid">
        {features.map((f) => (
          <Feature key={f.id} title={f.title} desc={f.desc} />
        ))}
      </div>
    </div>
  );
}

function Description() {
  return (
    <div className="description-card">
      <h3 className="section-label">Про продукт</h3>
      <h2>Розумний стіл нового покоління</h2>
      <p>
        SmartDesk Pro — ергономічний стіл із вбудованим контролером висоти,
        бездротовою зарядкою та голосовим керуванням. Ідеальний для сучасного
        домашнього офісу та продуктивної роботи.
      </p>
    </div>
  );
}

function ProductDetails() {
  return (
    <div className="product-details">
      <Description />
      <Features features={featuresData} />
    </div>
  );
}

function ProductHeader() {
  return (
    <header className="product-header">
      <h1>SmartDesk Pro 2024</h1>
      <p className="header-sub">Ергономіка нового рівня</p>
    </header>
  );
}

function ProductFooter() {
  return (
    <footer className="product-footer">
      <div className="footer-info">
        <span className="footer-label">Автор</span>
        <span className="footer-value">Поліна — КН-321</span>
      </div>
      <div className="footer-info">
        <span className="footer-label">Контакт</span>
        <span className="footer-value">polinaastanislavchuk@gmail.com</span>
      </div>
    </footer>
  );
}

function ProductPage() {
  return (
    <div className="product-page">
      <ProductHeader />
      <ProductDetails />
      <ProductFooter />
    </div>
  );
}

export default ProductPage;