'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './Showcase.module.css';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { featuredVisualProducts, fullCatalogData } from '@/data/products';

const featuredCategories = [
  { id: 1, title: "Hair Care", image: "/productimages/WhatsApp Image 2026-06-05 at 16.18.08.jpeg" },
  { id: 2, title: "Skin Care", image: "/productimages/WhatsApp Image 2026-06-05 at 16.18.06.jpeg" },
  { id: 3, title: "Salon Essentials", image: "/productimages/WhatsApp Image 2026-06-05 at 16.18.04.jpeg" },
  { id: 4, title: "Body Care", image: "/productimages/WhatsApp Image 2026-06-05 at 16.18.11.jpeg" },
  { id: 5, title: "Private Label Manufacturing", image: "/productimages/WhatsApp Image 2026-06-05 at 16.18.12.jpeg" }
];

export function Showcase() {
  const [selectedProduct, setSelectedProduct] = useState<typeof featuredVisualProducts[0] | null>(null);

  const openModal = (product: typeof featuredVisualProducts[0]) => {
    setSelectedProduct(product);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProduct(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="products" className={`section-padding ${styles.showcaseSection}`}>
      <div className="container">
        
        {/* Carousel Section */}
        <div className={styles.featuredHeader}>
          <SectionHeading 
            title="Our Manufacturing Portfolio" 
            subtitle="A complete range of salon-grade and personal care products manufactured for distributors, salons, wholesalers, retailers, and private-label brands."
          />
        </div>

        <div className={styles.carouselContainer}>
          {featuredCategories.map(cat => (
            <div key={cat.id} className={styles.carouselItem}>
              <Image 
                src={cat.image} 
                alt={cat.title} 
                fill 
                className={styles.carouselImage}
              />
              <div className={styles.carouselOverlay}>
                <div className={styles.carouselEyebrow}>Manufacturing Category</div>
                <h3 className={styles.carouselTitle}>{cat.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Visual Products (Products with Images) */}
        <div className={styles.gallery}>
          {featuredVisualProducts.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.imageContainer}>
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className={styles.productImage}
                />
              </div>
              <div className={styles.productInfo}>
                <div className={styles.productCategory}>{product.category}</div>
                <h3 className={styles.productName}>{product.name}</h3>
                <div className={styles.cardActions}>
                  <button className={`${styles.actionBtn} ${styles.quickViewBtn}`} onClick={() => openModal(product)}>
                    Quick View
                  </button>
                  <a href="#" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('open-inquiry-modal')); }} className={`${styles.actionBtn} ${styles.inquiryBtn}`} style={{ display: 'block', textDecoration: 'none' }}>
                    Inquiry
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Catalog Section (Text/Layout based) */}
        <div className={styles.catalogHeader}>
          <SectionHeading 
            title="Complete Product Catalog" 
            subtitle="Explore our full range of 50+ formulations available for bulk and private label manufacturing."
          />
        </div>

        <div className={styles.catalogGrid}>
          {fullCatalogData.map((catalogItem, idx) => (
            <div key={idx} className={styles.catalogCard}>
              <div className={styles.catalogLeftLine} aria-hidden="true" />
              <div className={styles.catalogNum}>{String(idx + 1).padStart(2, '0')}</div>
              <h3 className={styles.catalogCategoryTitle}>{catalogItem.category}</h3>
              
              <div className={styles.catalogSection}>
                <div className={styles.catalogSectionLabel}>Available Variants</div>
                <div className={styles.catalogTags}>
                  {catalogItem.variants.map((variant, i) => (
                    <span key={i} className={styles.catalogTag}>{variant}</span>
                  ))}
                </div>
              </div>

              <div className={styles.catalogSection}>
                <div className={styles.catalogSectionLabel}>Bulk Quantities</div>
                <div className={styles.catalogTags}>
                  {catalogItem.sizes.map((size, i) => (
                    <span key={i} className={`${styles.catalogTag} ${styles.catalogSizeTag}`}>{size}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Luxury Modal Popup for Featured Products */}
      {selectedProduct && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={closeModal}>×</button>
            <div className={styles.modalImageContainer}>
              <Image 
                src={selectedProduct.image} 
                alt={selectedProduct.name}
                fill
                className={styles.modalImage}
              />
            </div>
            <div className={styles.modalInfo}>
              <div className={styles.modalCategory}>{selectedProduct.category}</div>
              <h2 className={styles.modalTitle}>{selectedProduct.name}</h2>
              
              <p className={styles.modalDesc}>
                Premium grade {selectedProduct.name.toLowerCase()} manufactured using state-of-the-art facilities. Formulated specifically to meet international salon and personal care standards.
              </p>

              <div className={styles.variantSection}>
                <div className={styles.variantLabel}>Available Variants:</div>
                <div className={styles.variantTags}>
                  {selectedProduct.variants.map((variant, i) => (
                    <span key={i} className={styles.tag}>{variant}</span>
                  ))}
                </div>
              </div>

              <div className={styles.variantSection}>
                <div className={styles.variantLabel}>Available Bulk Sizes:</div>
                <div className={styles.variantTags}>
                  {selectedProduct.sizes.map((size, i) => (
                    <span key={i} className={styles.tag}>{size}</span>
                  ))}
                </div>
              </div>

              <ul className={styles.featuresList}>
                <li>Bulk Manufacturing Available</li>
                <li>Private Label & Custom Branding Ready</li>
                <li>Premium Salon-Grade Quality</li>
              </ul>

              <div className={styles.modalActions}>
                <a href="#" onClick={(e) => { e.preventDefault(); closeModal(); window.dispatchEvent(new CustomEvent('open-inquiry-modal')); }}>
                  <Button variant="primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
                    Request Bulk Inquiry
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
