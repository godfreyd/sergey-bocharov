import { FC } from 'react';
import Head from 'next/head';

export const SITE_URL = 'https://sergeybocharov.com';
export const SITE_NAME = 'Sergey Bocharov';

const DEFAULT_DESCRIPTION =
    'Sergey Bocharov — frontend team lead and Senior / Staff Software Engineer. React, TypeScript, Node.js, frontend platforms and developer infrastructure.';

export interface IPageMetadata {
    /** Page-specific part of the title, e.g. "Writing". Omit on the home page. */
    title?: string;
    description?: string;
    /** Path of the page, e.g. "/writing". Used for the canonical URL. */
    path?: string;
    /** Extra JSON-LD objects for this page. */
    jsonLd?: object[];
}

export const PageMetadata: FC<IPageMetadata> = ({
    title,
    description = DEFAULT_DESCRIPTION,
    path = '/',
    jsonLd = [],
}) => {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_NAME;
    const url = `${SITE_URL}${path}`;

    return (
        <Head>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta
                name="viewport"
                content="initial-scale=1.0, width=device-width"
            />
            <link rel="canonical" href={url} />
            <link rel="icon" href="/favicon.ico" />

            <meta property="og:type" content="website" />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={`${SITE_URL}/photo.jpg`} />
            <meta name="twitter:card" content="summary" />
            <meta name="twitter:site" content="@bocharov__s" />

            {jsonLd.map((data, i) => (
                <script
                    key={i}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
                />
            ))}
        </Head>
    );
};
