import { FC, ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from './Header.module.scss';

export interface IHeader {
    children?: ReactNode;
}

export const NAV_ITEMS = [
    { href: '/', name: 'Home' },
    { href: '/about', name: 'About' },
    { href: '/projects', name: 'Projects' },
    { href: '/writing', name: 'Writing' },
    { href: '/speaking', name: 'Speaking' },
];

export const Header: FC<IHeader> = ({ children }) => {
    const { pathname } = useRouter();

    return (
        <header className={styles.Header}>
            <nav aria-label="Main">
                <ul className={styles.Nav}>
                    {NAV_ITEMS.map(item => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={styles.Link}
                                aria-current={
                                    pathname === item.href ? 'page' : undefined
                                }
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            {children}
        </header>
    );
};
