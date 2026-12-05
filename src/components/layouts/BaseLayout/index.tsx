import { FC } from 'react';

import { PageMetadata, IPageMetadata } from '../../PageMetadata';
import { Header } from '../../Header';
import { Main, IMain } from '../../Main';
import { Footer } from '../../Footer';

export interface ILayoutOptions extends IMain, IPageMetadata {
    noFooter?: boolean;
}

export const BaseLayout: FC<ILayoutOptions> = ({
    children,
    noFooter = false,
    title,
    description,
    path,
    jsonLd,
}) => (
    <>
        <PageMetadata
            title={title}
            description={description}
            path={path}
            jsonLd={jsonLd}
        />
        <Header />
        <Main>{children}</Main>
        {!noFooter && <Footer />}
    </>
);
