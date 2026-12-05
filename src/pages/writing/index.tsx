import Link from 'next/link';
import { BaseLayout } from '../../components/layouts/BaseLayout';
import { Button } from '../../components/Button';
import { Title } from '../../components/Title';
import { Section } from '../../components/Section';
import style from './Writing.module.scss';

function Writing() {
	return (
		<BaseLayout
            title="Writing"
            path="/writing"
            description="Articles by Sergey Bocharov on frontend engineering, React performance, WebSockets, data-heavy dashboards and AI in engineering."
        >
			<Title tag="h1">Writing</Title>
			<Section>
				<ul className={style.List}>
					<li>
						<span className={style.Date}>11/2026</span>
						<Link target="_blank" href="https://dev.to/bocharov/the-elevator-test-when-your-websocket-is-open-but-your-app-is-dead-2mc1">
							The Elevator Test: When Your WebSocket Is Open but Your App Is Dead
						</Link>
					</li>
					<li>
						<span className={style.Date}>10/2026</span>
						<Link target="_blank" href="https://dev.to/bocharov/virtualization-isnt-enough-making-long-lists-actually-fast-4cn2">
							Virtualization Isn't Enough: Making Long Lists Actually Fast
						</Link>
					</li>
					<li>
						<span className={style.Date}>10/2026</span>
						<Link target="_blank" href="https://medium.com/@sergey-bocharov/40-engineering-practices-for-building-reliable-software-with-coding-agents-2072e628ab4d">
							40 Engineering Practices for Building Reliable Software with Coding Agents
						</Link>
					</li>
					<li>
						<span className={style.Date}>10/2026</span>
						<Link target="_blank" href="https://dev.to/bocharov/from-100-million-events-to-1200-pixels-engineering-a-data-heavy-dashboard-30ke">
							From 100 Million Events to 1,200 Pixels: Engineering a Data-Heavy Dashboard
						</Link>
					</li>
					<li>
						<span className={style.Date}>08/2026</span>
						<Link target="_blank" href="https://medium.com/@sergey-bocharov/ai-agents-are-great-your-engineering-system-isnt-ready-for-them-c71db8e67ea7">
							AI Agents Are Great. Your Engineering System Isn’t Ready for Them
						</Link>
					</li>
					<li>
						<span className={style.Date}>08/2026</span>
						<Link target="_blank" href="https://dev.to/bocharov/you-dont-modularise-a-frontend-by-moving-files-c6o">
							You Don't Modularise a Frontend by Moving Files
						</Link>
					</li>
					<li>
						<span className={style.Date}>08/2026</span>
						<Link target="_blank" href="https://dev.to/bocharov/teaching-an-ai-to-review-frontend-code-1cc8">
							Teaching an AI to Review Frontend Code
						</Link>
					</li>
					<li>
						<span className={style.Date}>05/2025</span>
						<Link target="_blank" href="https://medium.com/@sergey-bocharov/organizing-crud-operations-with-next-js-and-tanstack-query-63d53e539608">
							Mastering CRUD Operations with Next.js and TanStack Query
						</Link>
					</li>
					<li>
						<span className={style.Date}>03/2022</span>
						<Link target="_blank" href="https://medium.com/@sergey-bocharov/debugging-tricks-for-non-frontend-developers-c41360fd38b6">
							Debugging-tricks for non-frontend developers
						</Link>
					</li>
					<li>
						<span className={style.Date}>06/2018</span>
						<Link target="_blank" href="https://www.smashingmagazine.com/2018/06/bem-for-beginners/">
							BEM For Beginners: Why You Need BEM (co-author)
						</Link>
					</li>
					<li>
						<span className={style.Date}>09/2017</span>
						<Link target="_blank" href="https://habr.com/ru/company/yandex/blog/337166/">
							Switching to the server side with bem-express
						</Link>
					</li>
				</ul>
			</Section>
			<Button onClick={() => window.history.back()}>Back</Button>
		</BaseLayout>
	);
}

export default Writing;
