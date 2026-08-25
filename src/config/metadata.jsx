// src/config/metadata.jsx
import { Helmet } from 'react-helmet';

export const SeoHelmet = () => (
    <Helmet>
        {/* Title */}
        <title>Sitti Nur Khalisah | Portfolio - Web Developer | React Developer | Frontend Engineer</title>

        {/* Meta Description */}
        <meta
            name="description"
            content="Portfolio Sitti Nur Khalisah - Web Developer | React Developer | Frontend Engineer. Explore my projects and experience."
        />

        {/* Meta Keywords */}
        <meta
            name="keywords"
            content="Sitti Nur Khalisah, sittinurkhalisah, Lisa, web developer, react developer, frontend engineer, portfolio"
        />

        {/* Meta Author */}
        <meta name="author" content="Sitti Nur Khalisah" />

        {/* Open Graph / Facebook Meta Tags (for social sharing) */}
        <meta property="og:title" content="Sitti Nur Khalisah | Portfolio - Web Developer | React Developer | Frontend Engineer" />
        <meta
            property="og:description"
            content="Portfolio Sitti Nur Khalisah - Web Developer | React Developer | Frontend Engineer. Explore my projects and experience."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://abdulrahemfaqih.works" />
        <meta property="og:image" content="https://abdulrahemfaqih.works/me.jpg" />

        {/* Twitter Meta Tags (for social sharing) */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sitti Nur Khalisah | Portfolio - Web Developer | React Developer | Frontend Engineer" />
        <meta
            name="twitter:description"
            content="Portfolio Sitti Nur Khalisah - Web Developer | React Developer | Frontend Engineer. Explore my projects and experience."
        />
        <meta name="twitter:image" content="https://abdulrahemfaqih.works/me.jpg" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://abdulrahemfaqih.works" />
    </Helmet>
);