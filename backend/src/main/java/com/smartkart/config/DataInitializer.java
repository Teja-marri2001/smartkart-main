package com.smartkart.config;

import com.smartkart.entity.*;
import com.smartkart.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

/**
 * Seeds the demo catalog and keeps it healthy.
 *
 * Runs on every startup and is idempotent:
 *  - creates any missing seed categories, products, users and coupons;
 *  - repairs image URLs on existing rows that are blank or point to photos
 *    that are known to be dead (so an existing MySQL database gets fixed too).
 *
 * Every photo id below was checked to return HTTP 200 and to show the product it is used for.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private static final String UNSPLASH = "https://images.unsplash.com/photo-%s?w=%d&q=80&auto=format&fit=crop";

    /** Photo ids that previously shipped with the seed data and now return 404. */
    private static final Set<String> DEAD_PHOTO_IDS = Set.of(
            "1461896836934-ff607b0089c0",
            "1484101403633-56289189acf2",
            "1511467687858-23d96c4e24a0",
            "1586495777740-3753e7750981",
            "1596462502278-27bfdd403348",
            "1596755094514-f87e34085b23",
            "1602928321294-1921a9a8a806",
            "1620916564558-096f3520a5df"
    );

    private record CategorySeed(String slug, String name, String description, String photoId) {}

    private record ProductSeed(String name, String legacyName, String categorySlug, String brand,
                               String description, String price, String discount, int stock,
                               String rating, int reviewCount, String photoId,
                               boolean featured, boolean trending, boolean flashDeal) {}

    private static final List<CategorySeed> CATEGORIES = List.of(
            new CategorySeed("electronics", "Electronics", "Latest gadgets and devices", "1498049794561-7780e7231661"),
            new CategorySeed("fashion", "Fashion", "Trendy apparel and accessories", "1445205170230-053b83016050"),
            new CategorySeed("home-living", "Home & Living", "Make your space beautiful", "1586023492125-27b2c045efd7"),
            new CategorySeed("beauty", "Beauty", "Skincare and cosmetics", "1522335789203-aabd1fc54bc9"),
            new CategorySeed("sports", "Sports", "Gear up for fitness", "1517836357463-d25dfeac3438")
    );

    private static final List<ProductSeed> PRODUCTS = List.of(
            // Electronics
            new ProductSeed("NovaPods Pro", null, "electronics", "NovaTech",
                    "Premium wireless earbuds with active noise cancellation and 30-hour battery life.",
                    "4999", "15", 120, "4.7", 89, "1590658268037-6bf12165a8df", true, true, true),
            new ProductSeed("UltraBook Air 14", null, "electronics", "NovaTech",
                    "Lightweight 14-inch laptop for creators, with all-day battery and a crisp display.",
                    "74999", "10", 45, "4.8", 56, "1496181133206-80ce9b88a853", true, true, false),
            new ProductSeed("Smart Watch Series X", null, "electronics", "NovaTech",
                    "Health and fitness tracking with an always-on AMOLED display.",
                    "12999", "20", 80, "4.6", 134, "1523275335684-37898b6baf30", true, false, true),
            new ProductSeed("Mechanical Keyboard", null, "electronics", "NovaTech",
                    "Compact hot-swappable mechanical keyboard with tactile switches.",
                    "4499", "12", 55, "4.9", 44, "1618384887929-16ec33fab9ef", false, true, false),
            new ProductSeed("Studio Wireless Headphones", null, "electronics", "NovaTech",
                    "Over-ear headphones with rich bass, soft cushions and 40-hour playback.",
                    "6999", "18", 70, "4.6", 61, "1505740420928-5e560c06d30e", false, true, false),
            new ProductSeed("Mirrorless Camera Kit", null, "electronics", "NovaTech",
                    "24MP mirrorless camera with two prime lenses for travel and portraits.",
                    "58999", "8", 20, "4.8", 23, "1516035069371-29a1b244cc32", false, false, false),

            // Fashion
            new ProductSeed("Minimal Linen Shirt", null, "fashion", "NovaWear",
                    "Breathable premium linen shirt in a relaxed everyday fit.",
                    "1899", "25", 200, "4.5", 42, "1602810318383-e386cc2a3ccf", true, true, false),
            new ProductSeed("Classic Leather Jacket", "Classic Denim Jacket", "fashion", "NovaWear",
                    "Timeless black biker jacket with a soft lining and silver zips.",
                    "3499", "30", 75, "4.4", 28, "1551028719-00167b16eac5", false, true, true),
            new ProductSeed("Essential Cotton Tee", null, "fashion", "NovaWear",
                    "Heavyweight 100% cotton crew-neck tee that keeps its shape.",
                    "699", "10", 300, "4.5", 152, "1521572163474-6864f9cf17ab", false, false, false),
            new ProductSeed("Polarized Sunglasses", null, "fashion", "NovaWear",
                    "Classic frames with polarized UV400 lenses.",
                    "1799", "30", 140, "4.4", 73, "1572635196237-14b3f281503f", false, false, true),
            new ProductSeed("Minimalist Leather Watch", null, "fashion", "NovaWear",
                    "Clean analog dial on a genuine leather strap.",
                    "3299", "15", 65, "4.6", 38, "1524592094714-0f0654e20314", false, false, false),
            new ProductSeed("Everyday Laptop Backpack", null, "fashion", "NovaWear",
                    "Water-resistant backpack with a padded 15-inch laptop sleeve.",
                    "2499", "20", 95, "4.7", 87, "1553062407-98eeb64c6a62", false, true, false),

            // Home & Living
            new ProductSeed("Ceramic Planter Set", null, "home-living", "NovaHome",
                    "Set of two handcrafted minimalist planters for desks and shelves.",
                    "1299", "10", 150, "4.3", 19, "1463320898484-cdee8141c787", true, false, false),
            new ProductSeed("Aromatherapy Oil Blend", "Aromatherapy Diffuser", "home-living", "NovaHome",
                    "Pure essential-oil blend of lavender and cedarwood for calm evenings.",
                    "899", "15", 90, "4.6", 31, "1608571423902-eed4a5ad8108", false, true, false),
            new ProductSeed("Nordic Floor Lamp", null, "home-living", "NovaHome",
                    "Matte steel floor lamp with an adjustable shade.",
                    "4999", "20", 40, "4.5", 26, "1507473885765-e6ed057f782c", true, false, false),
            new ProductSeed("Stoneware Coffee Mug", null, "home-living", "NovaHome",
                    "Hand-glazed 350ml stoneware mug, microwave and dishwasher safe.",
                    "499", "0", 250, "4.7", 112, "1514228742587-6b1558fcca3d", false, false, false),
            new ProductSeed("Soy Wax Candle", null, "home-living", "NovaHome",
                    "Slow-burning soy candle with notes of vanilla and amber.",
                    "799", "15", 160, "4.8", 95, "1602874801007-bd458bb1b8b6", false, false, true),
            new ProductSeed("Cloud Comfort Pillow", null, "home-living", "NovaHome",
                    "Hotel-grade microfibre pillow with a breathable cotton cover.",
                    "1299", "10", 120, "4.4", 47, "1584100936595-c0654b55a2e2", false, false, false),

            // Beauty
            new ProductSeed("Vitamin C Serum", null, "beauty", "NovaGlow",
                    "Brightening serum with vitamin C and hyaluronic acid.",
                    "899", "20", 300, "4.7", 210, "1617897903246-719242758050", true, true, true),
            new ProductSeed("Matte Lipstick", "Matte Lipstick Set", "beauty", "NovaGlow",
                    "Long-lasting creamy matte lipstick in a soft nude shade.",
                    "1499", "35", 180, "4.5", 67, "1625093742435-6fa192b6fb10", false, false, true),
            new ProductSeed("Botanical Skincare Set", null, "beauty", "NovaGlow",
                    "Cleanser, toner, face oil and cream made with botanical extracts.",
                    "2499", "20", 85, "4.6", 54, "1612817288484-6f916006741a", true, false, false),
            new ProductSeed("Gentle Cleanser Trio", null, "beauty", "NovaGlow",
                    "Cleanser, toner and lotion for sensitive skin.",
                    "1199", "10", 130, "4.4", 39, "1631729371254-42c2892f0e6e", false, false, false),

            // Sports
            new ProductSeed("Yoga Mat Pro", null, "sports", "NovaFit",
                    "Non-slip, eco-friendly 6mm yoga mat.",
                    "1999", "15", 110, "4.8", 95, "1601925260368-ae2f83cf8b7f", true, true, false),
            new ProductSeed("Running Shoes Elite", null, "sports", "NovaFit",
                    "Lightweight knit running shoes with responsive cushioning.",
                    "5999", "25", 60, "4.6", 78, "1542291026-7eec264c27ff", true, false, true),
            new ProductSeed("Home Workout Kit", null, "sports", "NovaFit",
                    "Pair of 5kg dumbbells plus a resistance band for full-body workouts.",
                    "2799", "15", 75, "4.5", 58, "1584735935682-2f2b69dff9d2", false, true, false),
            new ProductSeed("Insulated Steel Bottle", null, "sports", "NovaFit",
                    "Double-walled 750ml bottle that keeps drinks cold for 24 hours.",
                    "899", "10", 220, "4.7", 141, "1602143407151-7111542de6e8", false, false, true),
            new ProductSeed("Pro Match Football", null, "sports", "NovaFit",
                    "Size 5 match football with a durable textured finish.",
                    "1499", "20", 90, "4.5", 36, "1614632537190-23e4146777db", false, false, false)
    );

    @Autowired private CategoryRepository categoryRepository;
    @Autowired private ProductRepository productRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private CouponRepository couponRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        Map<String, Category> categories = syncCategories();
        syncProducts(categories);
        seedUsers();
        seedCoupons();
    }

    private Map<String, Category> syncCategories() {
        Map<String, Category> bySlug = new HashMap<>();
        for (CategorySeed seed : CATEGORIES) {
            Category category = categoryRepository.findBySlug(seed.slug()).orElse(null);
            if (category == null) {
                category = new Category();
                category.setSlug(seed.slug());
                category.setName(seed.name());
                category.setDescription(seed.description());
                category.setImageUrl(imageUrl(seed.photoId(), 600));
                log.info("Created category {}", seed.name());
            } else if (needsNewImage(category.getImageUrl())) {
                category.setImageUrl(imageUrl(seed.photoId(), 600));
                log.info("Repaired image for category {}", category.getName());
            }
            bySlug.put(seed.slug(), categoryRepository.save(category));
        }
        return bySlug;
    }

    private void syncProducts(Map<String, Category> categories) {
        Map<String, Product> byName = new HashMap<>();
        for (Product p : productRepository.findAll()) {
            if (p.getName() != null) byName.putIfAbsent(p.getName(), p);
        }

        int created = 0, repaired = 0;
        for (ProductSeed seed : PRODUCTS) {
            String image = imageUrl(seed.photoId(), 800);
            Product product = byName.get(seed.name());

            if (product == null && seed.legacyName() != null) {
                product = byName.get(seed.legacyName());
                if (product != null) {
                    // Old seed name no longer matched its photo: rename it and give it the right picture.
                    product.setName(seed.name());
                    product.setDescription(seed.description());
                    setImage(product, image);
                    productRepository.save(product);
                    repaired++;
                    continue;
                }
            }

            if (product == null) {
                productRepository.save(newProduct(seed, categories.get(seed.categorySlug()), image));
                created++;
            } else if (needsNewImage(product.getImageUrl())) {
                setImage(product, image);
                productRepository.save(product);
                repaired++;
            }
        }
        if (created + repaired > 0) {
            log.info("Catalog sync: {} products created, {} products repaired", created, repaired);
        }
    }

    private Product newProduct(ProductSeed seed, Category category, String image) {
        Product p = new Product();
        p.setName(seed.name());
        p.setDescription(seed.description());
        p.setPrice(new BigDecimal(seed.price()));
        p.setDiscount(new BigDecimal(seed.discount()));
        p.setCategory(category);
        p.setBrand(seed.brand());
        p.setStock(seed.stock());
        p.setRating(new BigDecimal(seed.rating()));
        p.setReviewCount(seed.reviewCount());
        setImage(p, image);
        p.setFeatured(seed.featured());
        p.setTrending(seed.trending());
        p.setFlashDeal(seed.flashDeal());
        return p;
    }

    private void seedUsers() {
        createUserIfMissing("SmartKart Admin", "admin@novacart.com", "admin123", Role.ADMIN);
        createUserIfMissing("Demo User", "demo@novacart.com", "demo123", Role.USER);
    }

    private void createUserIfMissing(String name, String email, String rawPassword, Role role) {
        if (userRepository.existsByEmail(email)) return;
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setRole(role);
        userRepository.save(user);
        log.info("Created {} account {}", role, email);
    }

    private void seedCoupons() {
        createCouponIfMissing("WELCOME10", "10", "500", 6);
        createCouponIfMissing("FLASH20", "20", "2000", 1);
    }

    private void createCouponIfMissing(String code, String percent, String minOrder, int validMonths) {
        if (couponRepository.findByCodeIgnoreCase(code).isPresent()) return;
        Coupon coupon = new Coupon();
        coupon.setCode(code);
        coupon.setDiscountPercent(new BigDecimal(percent));
        coupon.setMinOrderAmount(new BigDecimal(minOrder));
        coupon.setActive(true);
        coupon.setExpiresAt(LocalDateTime.now().plusMonths(validMonths));
        couponRepository.save(coupon);
    }

    private static void setImage(Product product, String image) {
        product.setImageUrl(image);
        product.setImages(new ArrayList<>(List.of(image)));
    }

    private static String imageUrl(String photoId, int width) {
        return String.format(UNSPLASH, photoId, width);
    }

    private static boolean needsNewImage(String url) {
        if (url == null || url.isBlank() || url.contains("source.unsplash.com")) return true;
        return DEAD_PHOTO_IDS.stream().anyMatch(url::contains);
    }
}
