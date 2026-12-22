import { getContext, setContext } from 'svelte';

export type Locale = 'en' | 'ko';

const messages = {
	en: {
		'lang.label': 'Language',
		'lang.en': 'English',
		'lang.ko': '한국어',
		'theme.light': 'Light',
		'theme.dark': 'Dark',
		'theme.system': 'System',
		'theme.label': 'Theme',
		'nav.apps': 'Apps',
		'nav.servers': 'Servers',
		'nav.pricing': 'Pricing',
		'nav.open': 'Open menu',
		'nav.close': 'Close menu',
		'home.title': 'Amqhi - Back to the Basics',
		'home.heroTitle': 'Back to the Basics',
		'home.heroBody':
			'Restore the lightweight, fast utilities you truly own, with your favorite style.',
		'home.getStarted': 'Get started',
		'home.fastTitle': 'Fast',
		'home.fastBody': 'No need to wait for the app to open.',
		'home.designTitle': 'Design',
		'home.designBody': 'Stop worrying about updates from the maker.',
		'home.hostTitle': 'Self-hosting',
		'home.hostBody': 'Your data is entirely yours.',
		'home.platformTitle': 'Cross-platform',
		'home.platformBody': 'Reach your data anytime, anywhere.',
		'home.unifiedTitle': 'A unified ecosystem',
		'home.unifiedBody': 'Data you create once can be used in any app.',
		'home.lightTitle': 'Lightness',
		'home.lightBody': 'The tool stays focused on its essence.',
		'waitlist.notice':
			'The waitlist collects email addresses. They will only be used to share development progress and the first version release, and collected emails will be discarded after the first version is released.',
		'waitlist.button': 'Join the waitlist',
		'faq.title': 'Frequently asked questions',
		'faq.what.q': 'What does Amqhi do?',
		'faq.what.a':
			'Amqhi provides lightweight, fast utilities. Self-hosting is available, and it supports every major platform. Features including sync live in the core, so you can implement only the UI you want and build a custom app.',
		'faq.platforms.q': 'Which platforms are supported?',
		'faq.platforms.a': 'Windows, macOS, Linux, Android, and iOS.',
		'faq.order.q': 'What is the development order for apps and platforms?',
		'faq.order.a':
			'Cloud, Notes, Photos, and Music will be developed first for Android and Linux. While the Linux versions are being built, a Qt edition will also be provided so Windows and Mac users can use those builds. The order after that will be decided later.',
		'faq.hosting.q': 'Is self-hosting the only option?',
		'faq.hosting.a':
			'Self-hosting is available, and cloud hosting like a typical service will also be available. Cloud hosting is planned for later.',
		'faq.storage.q': 'Where is data stored?',
		'faq.storage.a':
			'On the server (self-hosting, or cloud hosting), and in the SQLite database and filesystem inside the app.',
		'faq.data.q': 'How is data connected across apps?',
		'faq.data.a':
			'Data you create once can be used in other apps, and each app shows it in the form that fits that app. For example, a note from Notes appears as a Markdown file in Cloud, a folder in Cloud appears as an album in Photos, and as a playlist in Music.',
		'faq.customUi.q':
			'How can users build apps with a custom UI, and how will Skeuomorphism, Flat, and Glass be provided?',
		'faq.customUi.a':
			'All logic except the UI is written once and kept separate. For each design paradigm, only the UI needs to be implemented on top of this core.',
		'faq.contact.q': 'Where can I send inquiries?',
		'faq.contact.a': 'support@amqhi.com',
		'faq.undecided.q':
			'What about pricing, privacy, terms, and other details that are not public yet?',
		'faq.undecided.a':
			'These have not been decided yet. They will be written when the first official release is ready.',
		'footer.tagline': 'Back to the Basics.',
		'footer.legal': 'Legal',
		'footer.privacy': 'Privacy',
		'footer.terms': 'Terms',
		'footer.imprint': 'Imprint',
		'footer.contact': 'Contact',
		'footer.community': 'Community',
		'footer.codeOfConduct': 'Code of Conduct',
		'footer.contributing': 'Contributing',
		'page.pricing': 'Pricing',
		'page.privacy': 'Privacy',
		'page.terms': 'Terms',
		'page.imprint': 'Imprint',
		'page.contact': 'Contact',
		'page.codeOfConduct': 'Code of Conduct',
		'page.contributing': 'Contributing Guidelines',
		'coc.respectful.title': 'Be respectful',
		'coc.respectful.body': 'Treat all contributors with respect.',
		'coc.professional.title': 'Stay professional',
		'coc.professional.body':
			'Be mindful when discussing sensitive topics such as politics and religion. Avoid unnecessary arguments and keep discussions constructive.',
		'coc.efforts.title': "Respect contributors' efforts",
		'coc.efforts.body':
			"Everyone who contributes to this project is generously giving their time. Even if you disagree with someone's code or approach, do not mock, insult, or belittle them.",
		'contributing.intro': 'Thanks for your interest in improving our projects!',
		'contributing.security.title': 'Security',
		'contributing.security.body':
			'Do not publicly disclose security vulnerabilities. Report them privately to support@amqhi.com.',
		'contributing.translation.title': 'Translation Support',
		'contributing.translation.body':
			"When contributing translations, follow each project's format.",
		'contributing.pr.title': 'Submitting Pull Requests',
		'contributing.conduct.title': 'Conduct',
		'contributing.conduct.body': 'Please read our Code of Conduct.',
		'contributing.before.title': 'Before Submitting',
		'contributing.test.title': 'Test before submitting',
		'contributing.test.body': 'Test your changes thoroughly before opening a pull request.',
		'contributing.minimal.title': 'Minimal changes',
		'contributing.minimal.body':
			'Make only the changes necessary to solve the problem. Avoid unrelated refactoring or modifications.',
		'contributing.commits.title': 'Commit messages',
		'contributing.commits.body':
			'Use clear and descriptive commit messages. Follow the existing commit message conventions.',
		'contributing.ai.title': 'AI Usage',
		'contributing.ownCode.title': 'Own your code',
		'contributing.ownCode.body':
			'You are welcome to use AI tools, but always read, understand, and test the generated code before submitting it.',
		'contributing.ownWriting.title': 'Write your own PR titles and descriptions',
		'contributing.ownWriting.body':
			'Use AI for proofreading and translating your own thoughts, not for deciding what to write. PR titles and descriptions should reflect your own understanding of the changes.',
		'contributing.ownDecisions.title': 'Make your own decisions',
		'contributing.ownDecisions.body':
			'Use AI for recommendations, not decisions. Consider its suggestions, but make the final decisions yourself.',
		'contributing.dev.title': 'Development Guidelines',
		'contributing.abstraction.title': 'On-demand abstraction',
		'contributing.abstraction.body':
			'Avoid premature abstractions. Introduce abstractions when they become necessary.',
		'contributing.focused.title': 'Focused pull requests',
		'contributing.focused.body': 'Keep pull requests focused on a specific issue or improvement.',
		'contributing.compat.title': 'Backward compatibility',
		'contributing.compat.body':
			'Maintain compatibility with existing APIs and avoid breaking changes unless explicitly discussed and agreed upon. Consider the impact on existing clients and database schemas.',
		comingSoon: 'Coming soon...',
		alphaDownload: 'Alpha release download',
		'link.sourceTitle': 'Source code',
		'link.sourceBody': "View this app's source code.",
		'link.translateTitle': 'Improve translations',
		'link.translateBody': "Refine this app's translations.",
		'link.feedbackTitle': 'Feedback',
		'link.feedbackBody': 'Send feedback about the app.',
		'link.serverTitle': 'Server setup',
		'link.serverBody': 'Set up a server for syncing data.',
		download: 'Download',
		copy: 'Copy',
		copied: 'Copied',
		'sr.os': 'Operating system',
		'sr.install': 'Install type',
		'sr.arch': 'Architecture',
		'sr.style': 'Style',
		'app.cloud.tagline': 'Where all of my data comes together.',
		'app.cloud.description':
			'Amqhi Cloud manages files, folders, notes, music, and all your data in one place, just like a file manager. Data from other apps appears here as files, and files you add can be used right away in each dedicated app.',
		'app.music.tagline': 'A premium music library in my hands.',
		'app.music.description':
			'Amqhi Music lets you freely edit music metadata and synced lyrics. Refine the details yourself and build a premium music library of your own.',
		'app.notes.tagline': 'Where all of my thoughts are kept.',
		'app.notes.description':
			'Amqhi Notes syncs notes in the lightest, fastest way. No need to wait for the app to open or worry about memory use. Read and write what you have written, right away.',
		'app.photos.tagline': 'A beautiful photo album of my own.',
		'app.photos.description':
			'Amqhi Photos is a gallery that lays out photos and videos clearly, without delay. No need to wait for a file manager to load the list. Enjoy the photos that matter, quickly and comfortably.',
		'app.web.tagline': 'My exploration, continued anywhere.',
		'app.web.description':
			'Amqhi Web carries the flow of browsing with you, anytime and anywhere. Reach your bookmarks and history immediately, free from the limits of an operating system or hardware.',
		'server.app.title': 'Server for Apps',
		'server.app.description': 'One server that syncs data across all apps.',
		'server.page.heading': 'Download the Amqhi app server',
		'server.page.body':
			"Sync every app's data, from Amqhi Cloud to Amqhi AI, with a single server.",
		'server.page.hosting': 'If setting up a server is a hassle, subscribe to cloud hosting.',
		'app.ai.tagline': 'A powerful assistant that helps me anywhere.',
		'app.ai.description':
			'Amqhi AI is an intelligent assistant that fully supports everyday life by drawing on data from the other apps in the ecosystem.'
	},
	ko: {
		'lang.label': '언어',
		'lang.en': 'English',
		'lang.ko': '한국어',
		'theme.light': '라이트',
		'theme.dark': '다크',
		'theme.system': '시스템',
		'theme.label': '테마',
		'nav.apps': '앱',
		'nav.servers': '서버',
		'nav.pricing': '요금',
		'nav.open': '메뉴 열기',
		'nav.close': '메뉴 닫기',
		'home.title': 'Amqhi - 다시 기본으로',
		'home.heroTitle': '다시 기본으로',
		'home.heroBody':
			'온전히 당신이 소유하던 가볍고 빠른 유틸리티를 제자리에, 당신이 좋아하던 스타일로.',
		'home.getStarted': '시작하기',
		'home.fastTitle': '빠름',
		'home.fastBody': '앱이 켜질 때까지 기다릴 필요 없습니다.',
		'home.designTitle': '디자인',
		'home.designBody': '더 이상 제작사의 업데이트를 걱정하지 마세요.',
		'home.hostTitle': '셀프 호스팅',
		'home.hostBody': '당신의 데이터는 온전히 당신의 것입니다.',
		'home.platformTitle': '크로스 플랫폼',
		'home.platformBody': '언제나, 어디에서나 당신의 데이터에 접근하세요.',
		'home.unifiedTitle': '통합된 생태계',
		'home.unifiedBody': '한 번 만든 데이터는 어느 앱에서나 사용할 수 있습니다.',
		'home.lightTitle': '가벼움',
		'home.lightBody': '도구는 본질에 집중합니다.',
		'waitlist.notice':
			'웨이트리스트에서는 이메일이 수집됩니다. 개발 진행 상황과 첫 버전 출시 소식만 보내 드리며, 첫 버전 출시 이후에는 수집한 이메일을 폐기합니다.',
		'waitlist.button': '웨이트리스트 참여',
		'faq.title': '자주 묻는 질문',
		'faq.what.q': 'Amqhi는 어떤 일을 하나요?',
		'faq.what.a':
			'가볍고 빠른 유틸리티를 제공합니다. 셀프 호스팅이 가능하고, 크로스 플랫폼을 지원합니다. 동기화를 비롯한 기능은 코어에 들어 있고, 사용자는 원하는 UI만 구현해 커스텀 앱을 만들 수 있습니다.',
		'faq.platforms.q': '어떤 플랫폼을 지원하나요?',
		'faq.platforms.a': 'Windows, macOS, Linux, Android, iOS입니다.',
		'faq.order.q': '앱 및 플랫폼의 개발 순서는?',
		'faq.order.a':
			'Cloud, Notes, Photos, Music을 Android와 Linux용으로 먼저 개발합니다. Linux용을 개발하는 과정에서 Windows와 Mac 사용자도 쓸 수 있는 빌드를 지원할 예정이며, 이름은 Qt edition입니다. 그 이후 개발 순서는 추후 결정합니다.',
		'faq.hosting.q': '셀프 호스팅만 가능한가요?',
		'faq.hosting.a':
			'셀프 호스팅도 가능하고, 일반 서비스처럼 클라우드 호스팅도 가능합니다. 클라우드 호스팅은 나중에 제공할 예정입니다.',
		'faq.storage.q': '데이터는 어디에 저장되나요?',
		'faq.storage.a':
			'서버(셀프 호스팅, 혹은 클라우드 호스팅)와, 앱 안의 SQLite 데이터베이스 및 파일 시스템에 저장됩니다.',
		'faq.data.q': '앱끼리 데이터는 어떻게 연결되나요?',
		'faq.data.a':
			'한 번 만든 데이터는 다른 앱에서 쓸 수 있고, 각 앱에 맞는 모습으로 보입니다. 예를 들어 메모장의 메모는 클라우드 앱에서 마크다운 파일로, 클라우드 앱의 폴더는 사진첩에서는 앨범으로, 음악앱에서는 플레이리스트로 보입니다.',
		'faq.customUi.q':
			'어떻게 사용자가 커스텀 UI로 앱을 만들 수 있으며, 어떻게 Skeuomorphism, Flat, Glass 이렇게 세 가지 디자인을 제공하겠다는 건가요?',
		'faq.customUi.a':
			'UI를 제외한 모든 로직은 한 번 작성해서 분리해 두고, 각 디자인 패러다임별로 이 코어를 활용해서 UI만 구현하면 되는 구조이기 때문입니다.',
		'faq.contact.q': '문의는 어디로 하나요?',
		'faq.contact.a': 'support@amqhi.com입니다.',
		'faq.undecided.q': '요금, 개인정보, 약관처럼 아직 공개되지 않은 내용은 어떻게 되나요?',
		'faq.undecided.a':
			'아직 결정되지 않았으며, 첫 버전 정식 릴리즈가 준비됐을 때 작성할 예정입니다.',
		'footer.tagline': '다시 기본으로.',
		'footer.legal': '법적 고지',
		'footer.privacy': '개인정보',
		'footer.terms': '이용약관',
		'footer.imprint': '발행정보',
		'footer.contact': '문의',
		'footer.community': '커뮤니티',
		'footer.codeOfConduct': '기여 행동 강령',
		'footer.contributing': '기여 가이드라인',
		'page.pricing': '요금',
		'page.privacy': '개인정보',
		'page.terms': '이용약관',
		'page.imprint': '발행정보',
		'page.contact': '문의',
		'page.codeOfConduct': '기여 행동 강령',
		'page.contributing': '기여 가이드라인',
		'coc.respectful.title': '존중하기',
		'coc.respectful.body': '모든 기여자를 존중해 주세요.',
		'coc.professional.title': '전문성 지키기',
		'coc.professional.body':
			'정치나 종교처럼 민감한 주제를 다룰 때는 신중해 주세요. 불필요한 논쟁은 피하고, 건설적인 논의를 이어가 주세요.',
		'coc.efforts.title': '기여자의 노력 존중하기',
		'coc.efforts.body':
			'이 프로젝트에 기여하는 모든 분은 기꺼이 자신의 시간을 내어 주고 있습니다. 누군가의 코드나 접근 방식에 동의하지 않더라도 조롱하거나, 모욕하거나, 깎아내리지 마세요.',
		'contributing.intro': '저희 프로젝트 개선에 관심을 가져 주셔서 감사합니다!',
		'contributing.security.title': '보안',
		'contributing.security.body':
			'보안 취약점을 공개적으로 알리지 마세요. support@amqhi.com으로 비공개로 제보해 주세요.',
		'contributing.translation.title': '번역 지원',
		'contributing.translation.body': '번역에 기여할 때는 각 프로젝트의 형식에 맞게 번역해 주세요.',
		'contributing.pr.title': '풀 리퀘스트 제출',
		'contributing.conduct.title': '행동 강령',
		'contributing.conduct.body': '행동 강령을 읽어 주세요.',
		'contributing.before.title': '제출 전 확인 사항',
		'contributing.test.title': '제출 전 테스트',
		'contributing.test.body': '풀 리퀘스트를 열기 전에 변경 사항을 충분히 테스트해 주세요.',
		'contributing.minimal.title': '최소한의 변경',
		'contributing.minimal.body':
			'문제 해결에 꼭 필요한 부분만 변경해 주세요. 관련 없는 리팩터링이나 수정은 피해 주세요.',
		'contributing.commits.title': '커밋 메시지',
		'contributing.commits.body':
			'명확하고 내용을 잘 설명하는 커밋 메시지를 작성해 주세요. 기존 커밋 메시지 규칙을 따라 주세요.',
		'contributing.ai.title': 'AI 사용',
		'contributing.ownCode.title': '코드에 책임지기',
		'contributing.ownCode.body':
			'AI 도구를 사용해도 좋지만, 생성된 코드는 반드시 직접 읽고, 이해하고, 테스트한 뒤 제출해 주세요.',
		'contributing.ownWriting.title': 'PR 제목과 설명은 직접 쓰기',
		'contributing.ownWriting.body':
			'AI는 무엇을 쓸지 정하는 데가 아니라, 자신의 생각을 교정하고 번역하는 데 사용해 주세요. PR 제목과 설명에는 변경 사항에 대한 본인의 이해가 담겨야 합니다.',
		'contributing.ownDecisions.title': '결정은 직접 내리기',
		'contributing.ownDecisions.body':
			'AI는 결정이 아니라 추천을 받는 데 사용해 주세요. 제안은 참고하되, 최종 결정은 직접 내려 주세요.',
		'contributing.dev.title': '개발 가이드라인',
		'contributing.abstraction.title': '필요할 때 추상화하기',
		'contributing.abstraction.body':
			'섣부른 추상화는 피해 주세요. 추상화는 필요해졌을 때 도입해 주세요.',
		'contributing.focused.title': '집중된 풀 리퀘스트',
		'contributing.focused.body': '풀 리퀘스트는 하나의 이슈나 개선 사항에 집중해 주세요.',
		'contributing.compat.title': '하위 호환성',
		'contributing.compat.body':
			'기존 API와의 호환성을 유지하고, 명시적으로 논의하고 합의하지 않았다면 호환성을 깨는 변경은 피해 주세요. 기존 클라이언트와 데이터베이스 스키마에 미치는 영향을 고려해 주세요.',
		comingSoon: '준비중...',
		alphaDownload: '알파 릴리즈 다운로드',
		'link.sourceTitle': '소스 코드',
		'link.sourceBody': '이 앱의 소스 코드를 봅니다.',
		'link.translateTitle': '번역 개선',
		'link.translateBody': '이 앱의 번역을 다듬습니다.',
		'link.feedbackTitle': '피드백',
		'link.feedbackBody': '앱에 대한 의견을 보냅니다.',
		'link.serverTitle': '서버 설정',
		'link.serverBody': '데이터 동기화 서버를 설정합니다.',
		download: '다운로드',
		copy: '복사',
		copied: '복사됨',
		'sr.os': '운영체제',
		'sr.install': '설치 종류',
		'sr.arch': '아키텍처',
		'sr.style': '스타일',
		'app.cloud.tagline': '나의 모든 데이터가 모이는 공간',
		'app.cloud.description':
			'Amqhi Cloud는 파일, 폴더, 노트, 음악 등 모든 데이터가 한곳에서 파일 매니저처럼 다뤄지는 앱입니다. 다른 앱의 데이터는 이곳에서 파일 형태로 보여지며, 올려둔 파일은 각 전용 앱에서 바로 활용할 수 있습니다.',
		'app.music.tagline': '내 손안의 프리미엄 음악 라이브러리',
		'app.music.description':
			'Amqhi Music은 음악 메타데이터를 자유롭게 수정하고 싱크 가사를 편집할 수 있는 앱입니다. 디테일한 정보를 직접 다듬어 나만의 프리미엄 음악 라이브러리를 구축해 보세요.',
		'app.notes.tagline': '나의 모든 생각이 담기는 곳',
		'app.notes.description':
			'Amqhi Notes는 메모를 가장 가볍고 빠르게 동기화합니다. 앱이 켜지길 기다릴 필요도, 메모리 사용량을 걱정할 필요도 없이 작성한 글을 즉시 확인하고 기록해 보세요.',
		'app.photos.tagline': '나만의 아름다운 사진첩',
		'app.photos.description':
			'Amqhi Photos는 사진과 동영상을 지연 없이 선명하게 펼쳐주는 갤러리 앱입니다. 파일 매니저가 목록을 로드할 때까지 기다릴 필요 없이, 소중한 사진들을 빠르고 쾌적하게 감상해 보세요.',
		'app.web.tagline': '어디서나 이어지는 나의 탐험',
		'app.web.description':
			'Amqhi Web은 웹 탐색의 흐름을 언제 어디서나 자유롭게 이어줍니다. 운영체제와 하드웨어의 제약 없이 북마크와 검색 기록에 즉시 접근해 보세요.',
		'server.app.title': '앱 통합 서버',
		'server.app.description': '모든 앱들의 데이터를 동기화하는 하나의 서버.',
		'server.page.heading': 'Amqhi 앱 서버 다운로드',
		'server.page.body':
			'하나의 서버로 Amqhi Cloud부터 Amqhi AI까지 모든 앱의 데이터를 동기화해 보세요.',
		'server.page.hosting': '만약 서버 설정이 번거로우시다면 클라우드 호스팅을 구독하세요.',
		'app.ai.tagline': '어디서나 나를 돕는 강력한 어시스턴트',
		'app.ai.description':
			'Amqhi AI는 생태계 내 다른 앱의 데이터를 종합적으로 활용하여 일상을 완벽하게 보조하는 지능형 어시스턴트입니다.'
	}
} as const;

export type MessageId = keyof (typeof messages)['en'];

const localeKey = Symbol('locale');

export function provideLocale(getLocale: () => Locale) {
	setContext(localeKey, getLocale);
}

export function useI18n() {
	const getLocale = getContext<() => Locale>(localeKey);
	return {
		get locale() {
			return getLocale();
		},
		t(id: MessageId) {
			return messages[getLocale()][id];
		}
	};
}

const bots =
	/googlebot|bingbot|duckduckbot|baiduspider|yandexbot|slurp|facebookexternalhit|twitterbot|linkedinbot|discordbot|applebot|ahrefsbot|semrushbot|petalbot|sogou|ia_archiver/i;

export function localeFromRequest(request: Request): Locale {
	const cookie = request.headers.get('cookie') ?? '';
	const saved = cookie.match(/(?:^|;\s*)locale=(en|ko)(?:\s*;|$)/);
	if (saved) return saved[1] as Locale;

	const userAgent = request.headers.get('user-agent') ?? '';
	if (bots.test(userAgent)) return 'en';

	const accepted = request.headers.get('accept-language') ?? '';
	const first = accepted.split(',')[0]?.trim().toLowerCase() ?? '';
	return first.startsWith('ko') ? 'ko' : 'en';
}

export function localeCookie(locale: Locale) {
	return `locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
}
