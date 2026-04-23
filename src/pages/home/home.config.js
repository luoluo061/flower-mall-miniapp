"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HOME_MOCK = void 0;
const HOME_ASSETS = {
    hero: "/assets/home/home-00-hero.png",
    topics: {
        flowers: "/assets/home/home-01-topic-flowers.png",
        travelSelection: "/assets/home/home-02-topic-travel-selection.svg",
        originGoods: "/assets/home/home-03-topic-origin-goods.svg",
        lifeService: "/assets/home/home-04-topic-life-service.svg",
        imageCustom: "/assets/home/home-05-topic-image-custom.svg"
    },
    products: {
        flowers: [
            "/assets/home/home-01-product-flowers-01.png",
            "/assets/home/home-01-product-flowers-02.png",
            "/assets/home/home-01-product-flowers-03.png",
            "/assets/home/home-01-product-flowers-04.png"
        ],
        travelSelection: [
            "/assets/home/home-02-product-travel-selection-01.svg",
            "/assets/home/home-02-product-travel-selection-02.svg",
            "/assets/home/home-02-product-travel-selection-03.svg",
            "/assets/home/home-02-product-travel-selection-04.svg"
        ],
        originGoods: [
            "/assets/home/home-03-product-origin-goods-01.svg",
            "/assets/home/home-03-product-origin-goods-02.svg",
            "/assets/home/home-03-product-origin-goods-03.svg",
            "/assets/home/home-03-product-origin-goods-04.svg"
        ],
        lifeService: [
            "/assets/home/home-04-product-life-service-01.svg",
            "/assets/home/home-04-product-life-service-02.svg",
            "/assets/home/home-04-product-life-service-03.svg",
            "/assets/home/home-04-product-life-service-04.svg"
        ],
        imageCustom: [
            "/assets/home/home-05-product-image-custom-01.svg",
            "/assets/home/home-05-product-image-custom-02.svg",
            "/assets/home/home-05-product-image-custom-03.svg",
            "/assets/home/home-05-product-image-custom-04.svg"
        ]
    }
};
const HOME_CATEGORIES = [
    { id: "flowers", name: "鲜花" },
    { id: "travelSelection", name: "文旅甄选" },
    { id: "originGoods", name: "产地好物" },
    { id: "lifeService", name: "生活服务" },
    { id: "imageCustom", name: "影像定制" }
];
const HOME_TOPIC_SECTIONS = [
    {
        id: "topic-flowers",
        categoryId: "flowers",
        editorial: {
            id: "flowers-editorial",
            image: HOME_ASSETS.topics.flowers,
            eyebrow: "SEASONAL EDIT",
            title: "鲜花",
            description: "以花材、花期与礼赠场景组织日常表达。",
            ctaText: "查看鲜花专题",
            tone: "warm",
            layout: "full"
        },
        showcase: {
            id: "flowers-showcase",
            sectionTitle: "鲜花",
            description: "鲜花专题下的轻量商品陈列。",
            subCategories: [
                { id: "bouquet", name: "经典花束" },
                { id: "gift", name: "礼赠组合" }
            ],
            products: [
                { id: "flowers-01", name: "暮色玫瑰花束", price: "¥299", image: HOME_ASSETS.products.flowers[0] },
                { id: "flowers-02", name: "奶油玫瑰杯", price: "¥268", image: HOME_ASSETS.products.flowers[1] },
                { id: "flowers-03", name: "焦糖玫瑰礼束", price: "¥329", image: HOME_ASSETS.products.flowers[2] },
                { id: "flowers-04", name: "白玫瑰手捧", price: "¥259", image: HOME_ASSETS.products.flowers[3] }
            ]
        }
    },
    {
        id: "topic-travel-selection",
        categoryId: "travelSelection",
        editorial: {
            id: "travel-editorial",
            image: HOME_ASSETS.topics.travelSelection,
            eyebrow: "LOCAL EDIT",
            title: "文旅甄选",
            description: "把城市记忆、地方风物和花礼放在同一套专题里。",
            ctaText: "查看文旅专题",
            tone: "soft",
            layout: "quiet"
        },
        showcase: {
            id: "travel-showcase",
            sectionTitle: "文旅甄选",
            description: "文旅专题下的轻量商品陈列。",
            subCategories: [
                { id: "city", name: "城市花礼" },
                { id: "limited", name: "限定组合" }
            ],
            products: [
                { id: "travel-01", name: "河源城市花礼", price: "¥239", image: HOME_ASSETS.products.travelSelection[0] },
                { id: "travel-02", name: "岭南风物花盒", price: "¥288", image: HOME_ASSETS.products.travelSelection[1] },
                { id: "travel-03", name: "旅途纪念花束", price: "¥199", image: HOME_ASSETS.products.travelSelection[2] },
                { id: "travel-04", name: "地方限定花礼", price: "¥318", image: HOME_ASSETS.products.travelSelection[3] }
            ]
        }
    },
    {
        id: "topic-origin-goods",
        categoryId: "originGoods",
        editorial: {
            id: "origin-editorial",
            image: HOME_ASSETS.topics.originGoods,
            eyebrow: "ORIGIN NOTES",
            title: "产地好物",
            description: "把产地、花期和器物整理成日常可购买的陈列。",
            ctaText: "查看产地专题",
            tone: "warm",
            layout: "wide"
        },
        showcase: {
            id: "origin-showcase",
            sectionTitle: "产地好物",
            description: "产地专题下的轻量商品陈列。",
            subCategories: [
                { id: "seasonal", name: "当季鲜切" },
                { id: "goods", name: "生活器物" }
            ],
            products: [
                { id: "origin-01", name: "产地鲜切玫瑰", price: "¥269", image: HOME_ASSETS.products.originGoods[0] },
                { id: "origin-02", name: "晨采混合花束", price: "¥309", image: HOME_ASSETS.products.originGoods[1] },
                { id: "origin-03", name: "原产地瓶花", price: "¥289", image: HOME_ASSETS.products.originGoods[2] },
                { id: "origin-04", name: "手作花器组合", price: "¥229", image: HOME_ASSETS.products.originGoods[3] }
            ]
        }
    },
    {
        id: "topic-life-service",
        categoryId: "lifeService",
        editorial: {
            id: "life-editorial",
            image: HOME_ASSETS.topics.lifeService,
            eyebrow: "SERVICE EDIT",
            title: "生活服务",
            description: "从周期花束到场景布置，把花变成日常服务。",
            ctaText: "查看服务专题",
            tone: "deep",
            layout: "quiet"
        },
        showcase: {
            id: "life-showcase",
            sectionTitle: "生活服务",
            description: "生活服务专题下的轻量商品陈列。",
            subCategories: [
                { id: "subscription", name: "周期花束" },
                { id: "scene", name: "场景布置" }
            ],
            products: [
                { id: "life-01", name: "周花订阅服务", price: "¥399", image: HOME_ASSETS.products.lifeService[0] },
                { id: "life-02", name: "餐桌花艺配置", price: "¥459", image: HOME_ASSETS.products.lifeService[1] },
                { id: "life-03", name: "节日场景花盒", price: "¥369", image: HOME_ASSETS.products.lifeService[2] },
                { id: "life-04", name: "小型空间布置", price: "¥299", image: HOME_ASSETS.products.lifeService[3] }
            ]
        }
    },
    {
        id: "topic-image-custom",
        categoryId: "imageCustom",
        editorial: {
            id: "image-editorial",
            image: HOME_ASSETS.topics.imageCustom,
            eyebrow: "IMAGE CUSTOM",
            title: "影像定制",
            description: "以影像、卡片和花束组合完成定制表达。",
            ctaText: "查看影像专题",
            tone: "soft",
            layout: "wide"
        },
        showcase: {
            id: "image-showcase",
            sectionTitle: "影像定制",
            description: "影像定制专题下的轻量商品陈列。",
            subCategories: [
                { id: "card", name: "影像卡片" },
                { id: "box", name: "定制礼盒" }
            ],
            products: [
                { id: "image-01", name: "影像花卡", price: "¥199", image: HOME_ASSETS.products.imageCustom[0] },
                { id: "image-02", name: "定制影像花束", price: "¥329", image: HOME_ASSETS.products.imageCustom[1] },
                { id: "image-03", name: "纪念礼盒", price: "¥429", image: HOME_ASSETS.products.imageCustom[2] },
                { id: "image-04", name: "照片桌花", price: "¥269", image: HOME_ASSETS.products.imageCustom[3] }
            ]
        }
    }
];
exports.HOME_MOCK = {
    hero: {
        image: HOME_ASSETS.hero,
        eyebrow: "FLOWER MALL EDITORIAL",
        title: "为日常挑选一束有分寸的花",
        subtitle: "把花束、礼盒与季节情绪，放进一条克制的品牌长页。",
        ctaText: "进入本季专题",
        progressText: "01 / 05",
        features: [
            { id: "fresh", title: "精选花材", subtitle: "按花期挑选" },
            { id: "gift", title: "礼盒装配", subtitle: "克制而完整" },
            { id: "daily", title: "日常花事", subtitle: "为生活留白" }
        ]
    },
    categories: HOME_CATEGORIES,
    topicSections: HOME_TOPIC_SECTIONS,
    bottomNav: [
        { id: "home", name: "首页", active: true },
        { id: "category", name: "分类", active: false },
        { id: "cart", name: "购物车", active: false },
        { id: "mine", name: "我的", active: false }
    ]
};
