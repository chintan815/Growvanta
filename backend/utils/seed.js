import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Blog from '../models/Blog.js';
import Portfolio from '../models/Portfolio.js';
import Testimonial from '../models/Testimonial.js';
import Service from '../models/Service.js';
import Contact from '../models/Contact.js';

dotenv.config();

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/growvanta';
    await mongoose.connect(mongoUri);
    console.log('[Seed]: Connected to MongoDB...');

    // Clear existing data
    await User.deleteMany();
    await Blog.deleteMany();
    await Portfolio.deleteMany();
    await Testimonial.deleteMany();
    await Service.deleteMany();
    await Contact.deleteMany();

    // 1. Seed Admin User
    const adminUser = await User.create({
      name: 'GrowVanta Admin',
      email: 'admin@growvanta.com',
      password: 'Admin@123456',
      role: 'admin',
    });
    console.log('✅ Admin User Created: admin@growvanta.com / Admin@123456');

    // 2. Seed Services
    const servicesData = [
      {
        title: 'Social Media Management',
        iconName: 'Share2',
        shortDescription: 'Complete end-to-end management of Instagram, Facebook, LinkedIn and TikTok platforms.',
        fullDescription: 'Our social media management service handles every single detail of your online presence—from content planning and scheduling to audience interaction and page growth.',
        features: ['Account Setup & Optimization', 'Content Scheduling', 'Multi-Platform Management', 'Monthly Growth Reports']
      },
      {
        title: 'Content Creation',
        iconName: 'Video',
        shortDescription: 'Professional reels, carousel posts, graphics, stories, and visual brand assets.',
        fullDescription: 'We produce eye-catching studio quality visual content tailored to your target audience and brand identity.',
        features: ['High-Res Graphics', '4K Reel Editing', 'Carousel Storytelling', 'Copywriting & Captions']
      },
      {
        title: 'Social Media Strategy',
        iconName: 'Target',
        shortDescription: 'Data-driven custom content roadmaps engineered around revenue and business goals.',
        fullDescription: 'No random posting. We craft a bulletproof strategy analyzing competitors, search intent, and trending themes.',
        features: ['Competitor Benchmark', 'Audience Personas', 'Content Pillars', 'Growth Roadmap']
      },
      {
        title: 'Reels & Short Videos',
        iconName: 'Clapperboard',
        shortDescription: 'High-converting viral short-form videos designed for maximum organic reach and retention.',
        fullDescription: 'Short-form video is the quickest way to explode brand awareness. We write scripts, edit, and optimize for algorithm velocity.',
        features: ['Scriptwriting', 'Hook & Frame Optimization', 'Dynamic Captions & Audio', 'Algorithm Optimization']
      },
      {
        title: 'Branding & Identity',
        iconName: 'Palette',
        shortDescription: 'Consistent visual identity, typography, logo design, and social media brand guidelines.',
        fullDescription: 'We turn plain businesses into iconic brands with premium color systems, fonts, templates, and brand voice guidelines.',
        features: ['Brand Kit & Palette', 'Social Templates', 'Logo Refinement', 'Style Guides']
      },
      {
        title: 'Performance Marketing',
        iconName: 'TrendingUp',
        shortDescription: 'ROI-focused Meta & TikTok paid ad campaigns designed to generate direct leads and sales.',
        fullDescription: 'Scale revenue with targeted ad creatives, retargeting funnels, and high-converting landing pages.',
        features: ['Meta Ads Manager', 'A/B Creative Testing', 'Pixel & Conversion Tracking', 'ROAS Optimization']
      },
      {
        title: 'Community Management',
        iconName: 'MessageSquare',
        shortDescription: 'Active comment moderation, DM management, and continuous audience engagement.',
        fullDescription: 'Build a loyal fan base with instant response times, proactive comment replies, and lead qualification via DMs.',
        features: ['24/7 Response Desk', 'DM Lead Nurturing', 'Comment Moderation', 'Audience Building']
      },
      {
        title: 'Analytics & Reporting',
        iconName: 'BarChart3',
        shortDescription: 'Comprehensive monthly performance breakdowns with transparent metrics and actionable insights.',
        fullDescription: 'Know exactly where every rupee goes. Get clean PDF dashboards highlighting follower growth, engagement rates, and ROI.',
        features: ['Monthly PDF Dashboard', 'KPI Performance Breakdown', 'Strategy Refinement', 'Direct Strategy Calls']
      }
    ];

    await Service.insertMany(servicesData);
    console.log('✅ Services Seeded (8 core services)');

    // 3. Seed Portfolio & Case Studies
    const portfolioData = [
      {
        title: 'Fashion Brand Viral Reel Campaign',
        clientName: 'Aura Couture Fashion',
        industry: 'E-commerce & Apparel',
        category: 'Reels',
        servicesProvided: ['Reels Production', 'Instagram Management', 'Influencer Outreach'],
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
        problem: 'Inconsistent posting and low engagement (<1%) with static photo posts.',
        solution: [
          'Shifted to 5 short-form reels/week highlighting fabric textures & outfit transitions',
          'Optimized trending audio hooks',
          'Integrated seamless CTA to Instagram Shop'
        ],
        results: [
          { label: '+220% Reach', metric: '2.4M Views' },
          { label: '+140% Engagement', metric: '48k Interactions' },
          { label: '+85% Website Traffic', metric: '14k Direct Clicks' }
        ],
        isFeatured: true
      },
      {
        title: 'Artisan Bakery Local Brand Explosion',
        clientName: 'Velvet Bakes & Cafe',
        industry: 'Food & Hospitality',
        category: 'Social Media',
        servicesProvided: ['Social Media Management', 'Local SEO', 'Community Management'],
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
        problem: 'Zero brand awareness for newly launched second outlet.',
        solution: [
          'Geotargeted Instagram reels showing baking process',
          'Local food influencer invite campaign',
          'User-generated content incentive program'
        ],
        results: [
          { label: '+310% Local Reach', metric: '850k Local Impressions' },
          { label: '+180% Footfall', metric: '3.5x Weekend Sales' },
          { label: '+95% Positive Reviews', metric: '500+ Google Reviews' }
        ],
        isFeatured: true
      },
      {
        title: 'SaaS Platform Rebrand & Visual Identity',
        clientName: 'FlowPulse AI',
        industry: 'B2B Software',
        category: 'Branding',
        servicesProvided: ['Visual Identity', 'LinkedIn Content Strategy', 'Carousels'],
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800',
        problem: 'Outdated visual graphics and struggle to capture enterprise leads.',
        solution: [
          'Dark mode aesthetic redesign with high-contrast electric blue accents',
          'Published 12 LinkedIn educational infographics/month',
          'Founder personal branding videos'
        ],
        results: [
          { label: '+190% LinkedIn Followers', metric: '+12,500 Followers' },
          { label: '+75% Qualified Inquiries', metric: '85 Inbound Demos' },
          { label: '3.8X Conversion Rate', metric: 'Top Industry Benchmark' }
        ],
        isFeatured: true
      },
      {
        title: 'Fitness Studio High-ROAS Meta Ads',
        clientName: 'PulseFit Fitness Club',
        industry: 'Health & Wellness',
        category: 'Ads',
        servicesProvided: ['Performance Marketing', 'Landing Page Copy', 'Ad Creatives'],
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
        problem: 'High cost per lead (₹1,200) making digital acquisition unprofitable.',
        solution: [
          'Redesigned video ad hooks featuring real client transformation testimonials',
          'Retargeting website visitors with 3-day trial passes',
          'Lookalike audiences based on top-tier members'
        ],
        results: [
          { label: '-55% Cost Per Lead', metric: '₹540 CPL' },
          { label: '+240% Membership Signups', metric: '142 New Members' },
          { label: '4.8X Return On Ad Spend', metric: 'ROAS' }
        ],
        isFeatured: false
      }
    ];

    await Portfolio.insertMany(portfolioData);
    console.log('✅ Portfolio & Case Studies Seeded');

    // 4. Seed Testimonials
    const testimonialsData = [
      {
        name: 'Rohan Sharma',
        business: 'Aura Couture Apparel',
        role: 'Founder & Creative Director',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        rating: 5,
        testimonial: 'GrowVanta completely transformed our social media presence. Within three months our engagement and leads increased dramatically. Their reel edits and content strategy are simply top tier!'
      },
      {
        name: 'Priya Mehta',
        business: 'Velvet Bakes Cafe',
        role: 'Co-Owner',
        photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
        rating: 5,
        testimonial: 'We saw a 3X increase in weekend footfall after GrowVanta launched our localized reel campaign. They do not just post photos; they actually build a brand that people care about.'
      },
      {
        name: 'Vikramaditya Rao',
        business: 'FlowPulse AI',
        role: 'CEO',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        rating: 5,
        testimonial: 'The team at GrowVanta understands B2B strategy deeply. Our LinkedIn reach exploded by 190% in under 90 days. Professional, punctual, and hyper-focused on business ROI.'
      },
      {
        name: 'Ananya Gupta',
        business: 'GlowRx Skincare',
        role: 'Marketing Head',
        photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
        rating: 5,
        testimonial: 'Hands down the best social agency we have worked with. They treat your business like their own, and the monthly analytics reports give complete clarity on growth metrics.'
      }
    ];

    await Testimonial.insertMany(testimonialsData);
    console.log('✅ Testimonials Seeded');

    // 5. Seed Blogs
    const blogPosts = [
      {
        title: '7 Proven Instagram Reel Strategies to 10X Your Reach in 2026',
        slug: '7-proven-instagram-reel-strategies-2026',
        category: 'Instagram Growth',
        shortDescription: 'Master the algorithm shift and turn casual reel viewers into loyal paying customers with these 7 strategic frameworks.',
        content: `
## Why Organic Reach Demands Short Video in 2026

Short-form video is no longer optional—it is the primary discovery engine across Instagram, TikTok, and YouTube Shorts. Algorithm updates heavily prioritize watch time, dynamic retention, and initial hook rates.

### 1. The 3-Second Visual Hook Rule
Your video must stop the scroll instantly. Use bold onscreen text, unexpected movement, or a curiosity gap within the first 3 seconds.

### 2. High-Contrast Micro-Captions
Over 70% of social video is consumed on mute. Clean, dynamic animated captions keep viewers glued even in public spaces.

### 3. Clear Call To Action (CTA)
Don't just end your reel. Prompt viewers with specific actions: "Comment 'STRATEGY' for the free template" to trigger algorithmic DM automation.
        `,
        featuredImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
        readTime: '6 min read',
        author: {
          name: 'Chintan Kathiriya',
          role: 'Head of Growth',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
        }
      },
      {
        title: 'How Local Businesses Can Outrank National Competitors on Social Media',
        slug: 'how-local-businesses-can-outrank-national-competitors',
        category: 'Social Media Marketing',
        shortDescription: 'Discover how geotargeting, hyper-local community content, and local influencers build unstoppable brand authority.',
        content: `
## The Local Advantage

National brands have massive budgets, but local businesses have something far more valuable: **relevance, authenticity, and physical proximity.**

### 1. Geotargeted Reels & Stories
Always tag exact locations and landmarks in your reels and stories to capture location-based explore feeds.

### 2. Micro-Influencer Partnerships
Partner with local creators (5k - 20k followers) whose audiences live within a 10-km radius of your business.
        `,
        featuredImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800',
        readTime: '4 min read',
        author: {
          name: 'Sarah Jenkins',
          role: 'Content Lead',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
        }
      },
      {
        title: 'The Blueprint for Building a High-Converting Social Media Brand Identity',
        slug: 'blueprint-for-building-social-media-brand-identity',
        category: 'Branding',
        shortDescription: 'Typography, color psychology, and grid consistency—how to make your brand instantly recognizable in crowded feeds.',
        content: `
## Why Visual Consistency Drives Trust

Consumers need 7 to 10 brand touchpoints before making a buying decision. If your social profiles look mismatched, potential buyers lose confidence.

### Core Elements of a Social Brand Kit
- 2 Primary Colors & 1 Electric Accent Color
- Primary Typography pairing (e.g. Inter + Plus Jakarta Sans)
- Standardized Story & Grid Layout Templates
        `,
        featuredImage: 'https://images.unsplash.com/photo-1542744094-3a3172720180?w=800',
        readTime: '5 min read',
        author: {
          name: 'Alex Rivera',
          role: 'Creative Director',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
        }
      }
    ];

    await Blog.insertMany(blogPosts);
    console.log('✅ Blog Posts Seeded');

    console.log('\n🎉 ALL GROWVANTA SEED DATA POPULATED SUCCESSFULLY!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error Seeding Data:', error.message);
    process.exit(1);
  }
};

seedData();
