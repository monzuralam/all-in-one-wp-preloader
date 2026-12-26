/**
 * WordPress dependencies
 */
import { useEffect, useState } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import Icon from './Icon';
import { Thumb, EnableArt, DesignArt, AppearanceArt } from './art';
import Tutorials, { TutorialList, getTutorials } from './Tutorials';
import {
	PLUGIN_URL,
	SUPPORT_URL,
	REVIEW_URL,
	VIDEO_URL,
	version,
	settingsLink,
	getSetup,
	getDesigns,
	getFaqs,
	getReleases,
	getBadgeLabel,
} from './data';

const TABS = [ 'overview', 'tutorials', 'faq', 'whats-new' ];

// &tab=faq opens that tab, and &tab=tutorials&guide=logo opens that tutorial.
const getParam = ( name ) =>
	new URLSearchParams( window.location.search ).get( name );

const getInitialTab = () =>
	TABS.includes( getParam( 'tab' ) ) ? getParam( 'tab' ) : 'overview';

const getInitialGuide = () => {
	const ids = getTutorials().map( ( t ) => t.id );
	return ids.includes( getParam( 'guide' ) ) ? getParam( 'guide' ) : ids[ 0 ];
};

/* ------------------------------------------------------------------ Hero */

function Hero( { openTutorial } ) {
	return (
		<header className="ai1wp-gs-hero">
			<div className="ai1wp-gs-hero__grid" aria-hidden="true" />
			<div className="ai1wp-gs-hero__glow" aria-hidden="true" />

			<span className="ai1wp-gs-hero__version">
				{ sprintf(
					/* translators: %s: plugin version */
					__( 'Version %s', 'all-in-one-wp-preloader' ),
					version
				) }
			</span>

			<div className="ai1wp-gs-hero__inner">
				<span className="ai1wp-gs-hero__logo" aria-hidden="true" />
				<h1>
					{ __(
						'Welcome to All-in-One WP Preloader.',
						'all-in-one-wp-preloader'
					) }
					<span className="ai1wp-gs-hero__accent">
						{ __(
							'A first impression worth the wait.',
							'all-in-one-wp-preloader'
						) }
					</span>
				</h1>
				<p>
					{ __(
						'Pick one of 7 animated designs, add your logo and color, and see it live before your visitors do.',
						'all-in-one-wp-preloader'
					) }
				</p>
				<div className="ai1wp-gs-hero__actions">
					<a
						className="ai1wp-gs-cta"
						href={ settingsLink( 'design' ) }
					>
						{ __(
							'Set up your preloader',
							'all-in-one-wp-preloader'
						) }
						<Icon name="arrowRight" />
					</a>
					<button
						type="button"
						className="ai1wp-gs-cta-ghost"
						onClick={ () => openTutorial( getTutorials()[ 0 ].id ) }
					>
						<Icon name="graduation" />
						{ __( 'Start a tutorial', 'all-in-one-wp-preloader' ) }
					</button>
				</div>
			</div>
		</header>
	);
}

/* ------------------------------------------------------------------ Tabs */

function TabNav( { tab, setTab } ) {
	const items = [
		{
			id: 'overview',
			icon: 'compass',
			label: __( 'Get Started', 'all-in-one-wp-preloader' ),
		},
		{
			id: 'tutorials',
			icon: 'graduation',
			label: __( 'Tutorials', 'all-in-one-wp-preloader' ),
		},
		{
			id: 'faq',
			icon: 'question',
			label: __( 'FAQ', 'all-in-one-wp-preloader' ),
		},
		{
			id: 'whats-new',
			icon: 'rocket',
			label: __( 'What’s New', 'all-in-one-wp-preloader' ),
		},
	];

	return (
		<div className="ai1wp-gs-tabs-wrap">
			<div
				className="ai1wp-gs-tabs"
				role="tablist"
				aria-label={ __(
					'Getting Started sections',
					'all-in-one-wp-preloader'
				) }
			>
				{ items.map( ( { id, icon, label } ) => (
					<button
						key={ id }
						type="button"
						role="tab"
						id={ `ai1wp-gs-tab-${ id }` }
						aria-selected={ tab === id }
						aria-controls="ai1wp-gs-panel"
						className={ tab === id ? 'is-active' : '' }
						onClick={ () => setTab( id ) }
					>
						<Icon name={ icon } size={ 16 } />
						{ label }
					</button>
				) ) }
			</div>
		</div>
	);
}

function Heading( { title, text } ) {
	return (
		<div className="ai1wp-gs-heading">
			<h2>{ title }</h2>
			{ text && <p>{ text }</p> }
		</div>
	);
}

/* -------------------------------------------------------------- Overview */

function Setup() {
	const { cards, enabled } = getSetup();

	return (
		<section className="ai1wp-gs-section">
			<Heading
				title={ __(
					'Your setup at a glance',
					'all-in-one-wp-preloader'
				) }
				text={ __(
					'A live summary of your saved settings.',
					'all-in-one-wp-preloader'
				) }
			/>

			<div className="ai1wp-gs-stats">
				{ cards.map( ( card ) => (
					<a
						key={ card.id }
						className="ai1wp-gs-card ai1wp-gs-stat is-link"
						href={ card.href }
					>
						<span className="ai1wp-gs-stat__top">
							{ card.image && (
								<span className="ai1wp-gs-stat__image">
									<img src={ card.image } alt="" />
								</span>
							) }
							{ ! card.image && card.id === 'color' && (
								<span
									className={ `ai1wp-gs-stat__swatch ${
										card.swatch ? '' : 'is-empty'
									}` }
									style={
										card.swatch
											? { background: card.swatch }
											: undefined
									}
								/>
							) }
							{ ! card.image && card.id !== 'color' && (
								<span
									className={ `ai1wp-gs-chip ${
										card.state === 'off' ? 'is-muted' : ''
									}` }
								>
									<Icon name={ card.icon } />
								</span>
							) }
							<span className="ai1wp-gs-corner">
								<Icon name="arrowUpRight" size={ 14 } />
							</span>
						</span>
						<span
							className={ `ai1wp-gs-stat__value ${
								card.state ? `is-${ card.state }` : ''
							}` }
						>
							{ card.state && (
								<span
									className="ai1wp-gs-dot"
									aria-hidden="true"
								/>
							) }
							{ card.value }
						</span>
						<span className="ai1wp-gs-stat__label">
							{ card.label }
						</span>
						<span className="ai1wp-gs-stat__note">
							{ card.note }
						</span>
					</a>
				) ) }
			</div>

			{ ! enabled && (
				<div className="ai1wp-gs-callout" role="note">
					<span className="ai1wp-gs-chip ai1wp-gs-chip--amber">
						<Icon name="power" />
					</span>
					<div>
						<strong>
							{ __(
								'Your preloader is off.',
								'all-in-one-wp-preloader'
							) }
						</strong>
						<span>
							{ __(
								'Visitors won’t see it until you turn on Enable Preloader and save.',
								'all-in-one-wp-preloader'
							) }
						</span>
					</div>
					<a
						href={ settingsLink( 'general' ) }
						className="ai1wp-gs-link"
					>
						{ __( 'Turn it on', 'all-in-one-wp-preloader' ) }
						<Icon name="arrowRight" size={ 14 } />
					</a>
				</div>
			) }
		</section>
	);
}

function Designs() {
	const { layout } = getSetup();

	return (
		<section className="ai1wp-gs-section">
			<Heading
				title={ __(
					'7 designs, ready to go',
					'all-in-one-wp-preloader'
				) }
				text={ __(
					'Each one hides with its own animation once the page has loaded.',
					'all-in-one-wp-preloader'
				) }
			/>
			<div className="ai1wp-gs-designs">
				{ getDesigns().map( ( design ) => (
					<a
						key={ design.value }
						className={ `ai1wp-gs-card ai1wp-gs-design is-link ${
							design.value === layout ? 'is-current' : ''
						}` }
						href={ settingsLink( 'design' ) }
					>
						<Thumb layout={ design.value } />
						<span className="ai1wp-gs-design__meta">
							<small>
								{ sprintf(
									/* translators: %s: design number */
									__(
										'Loader %s',
										'all-in-one-wp-preloader'
									),
									design.value
								) }
							</small>
							{ design.value === layout && (
								<span className="ai1wp-gs-current">
									{ __(
										'Current',
										'all-in-one-wp-preloader'
									) }
								</span>
							) }
						</span>
						<strong>{ design.name }</strong>
						<span className="ai1wp-gs-design__desc">
							{ design.desc }
						</span>
					</a>
				) ) }
				<a
					className="ai1wp-gs-card ai1wp-gs-design ai1wp-gs-design--more is-link"
					href={ settingsLink( 'preview' ) }
				>
					<span className="ai1wp-gs-chip">
						<Icon name="eye" />
					</span>
					<strong>
						{ __( 'See them live', 'all-in-one-wp-preloader' ) }
					</strong>
					<span className="ai1wp-gs-design__desc">
						{ __(
							'Try each design with your own logo in the Live Preview.',
							'all-in-one-wp-preloader'
						) }
					</span>
					<span className="ai1wp-gs-link">
						{ __( 'Open Live Preview', 'all-in-one-wp-preloader' ) }
						<Icon name="arrowRight" size={ 14 } />
					</span>
				</a>
			</div>
		</section>
	);
}

function Steps() {
	const steps = [
		{
			art: <EnableArt />,
			title: __( 'Turn it on', 'all-in-one-wp-preloader' ),
			text: __(
				'Switch on Enable Preloader and click Save Changes.',
				'all-in-one-wp-preloader'
			),
			action: __( 'Open General', 'all-in-one-wp-preloader' ),
			href: settingsLink( 'general' ),
		},
		{
			art: <DesignArt />,
			title: __( 'Pick a design', 'all-in-one-wp-preloader' ),
			text: __(
				'Choose one of the 7 designs and watch it in the Live Preview.',
				'all-in-one-wp-preloader'
			),
			action: __( 'Choose a design', 'all-in-one-wp-preloader' ),
			href: settingsLink( 'design' ),
		},
		{
			art: <AppearanceArt />,
			title: __( 'Make it yours', 'all-in-one-wp-preloader' ),
			text: __(
				'Add your logo and pick a background color that fits your site.',
				'all-in-one-wp-preloader'
			),
			action: __( 'Open Appearance', 'all-in-one-wp-preloader' ),
			href: settingsLink( 'appearance' ),
		},
	];

	return (
		<section className="ai1wp-gs-section">
			<Heading
				title={ __( 'Live in three steps', 'all-in-one-wp-preloader' ) }
				text={ __(
					'The whole setup takes about a minute.',
					'all-in-one-wp-preloader'
				) }
			/>
			<div className="ai1wp-gs-steps">
				{ steps.map( ( step, index ) => (
					<a
						key={ step.title }
						className="ai1wp-gs-card ai1wp-gs-step is-link"
						href={ step.href }
					>
						<div className="ai1wp-gs-step__art">
							<span className="ai1wp-gs-step__num">
								{ index + 1 }
							</span>
							{ step.art }
						</div>
						<h3>{ step.title }</h3>
						<p>{ step.text }</p>
						<span className="ai1wp-gs-link">
							{ step.action }
							<Icon name="arrowRight" size={ 14 } />
						</span>
					</a>
				) ) }
			</div>
		</section>
	);
}

function Help( { setTab } ) {
	const cards = [
		{
			icon: 'video',
			tone: 'red',
			title: __( 'Video overview', 'all-in-one-wp-preloader' ),
			text: __(
				'Watch the setup and every design in action.',
				'all-in-one-wp-preloader'
			),
			href: VIDEO_URL,
		},
		{
			icon: 'book',
			tone: 'amber',
			title: __( 'Plugin guide', 'all-in-one-wp-preloader' ),
			text: __(
				'Every feature explained on the plugin page.',
				'all-in-one-wp-preloader'
			),
			href: PLUGIN_URL,
		},
		{
			icon: 'lifeBuoy',
			tone: 'blue',
			title: __( 'Support forum', 'all-in-one-wp-preloader' ),
			text: __(
				'Ask a question and we’ll help you out.',
				'all-in-one-wp-preloader'
			),
			href: SUPPORT_URL,
		},
		{
			icon: 'question',
			tone: 'violet',
			title: __( 'Common questions', 'all-in-one-wp-preloader' ),
			text: __(
				'Quick answers to what people ask most.',
				'all-in-one-wp-preloader'
			),
			onClick: () => setTab( 'faq' ),
		},
	];

	return (
		<section className="ai1wp-gs-section ai1wp-gs-panel">
			<Heading
				title={ __(
					'Stuck? We’ve got you.',
					'all-in-one-wp-preloader'
				) }
				text={ __(
					'Watch it, read it, or ask us, whichever is fastest.',
					'all-in-one-wp-preloader'
				) }
			/>
			<div className="ai1wp-gs-help">
				{ cards.map( ( card ) => {
					const body = (
						<>
							<span className="ai1wp-gs-stat__top">
								<span
									className={ `ai1wp-gs-chip ai1wp-gs-chip--${ card.tone }` }
								>
									<Icon name={ card.icon } />
								</span>
								<span className="ai1wp-gs-corner">
									<Icon
										name={
											card.href
												? 'arrowUpRight'
												: 'arrowRight'
										}
										size={ 14 }
									/>
								</span>
							</span>
							<strong>{ card.title }</strong>
							<span>{ card.text }</span>
						</>
					);

					return card.href ? (
						<a
							key={ card.title }
							className="ai1wp-gs-card ai1wp-gs-help__card is-link"
							href={ card.href }
							target="_blank"
							rel="noopener noreferrer"
						>
							{ body }
						</a>
					) : (
						<button
							key={ card.title }
							type="button"
							className="ai1wp-gs-card ai1wp-gs-help__card is-link"
							onClick={ card.onClick }
						>
							{ body }
						</button>
					);
				} ) }
			</div>
		</section>
	);
}

function Review() {
	return (
		<section className="ai1wp-gs-review">
			<div>
				<span className="ai1wp-gs-stars" aria-hidden="true">
					{ [ 1, 2, 3, 4, 5 ].map( ( n ) => (
						<Icon key={ n } name="star" size={ 16 } />
					) ) }
				</span>
				<strong>
					{ __(
						'Enjoying All-in-One WP Preloader?',
						'all-in-one-wp-preloader'
					) }
				</strong>
				<span>
					{ __(
						'A quick review helps other people find it, and tells us what to build next.',
						'all-in-one-wp-preloader'
					) }
				</span>
			</div>
			<a
				className="ai1wp-gs-review__btn"
				href={ REVIEW_URL }
				target="_blank"
				rel="noopener noreferrer"
			>
				{ __( 'Leave a review', 'all-in-one-wp-preloader' ) }
				<Icon name="arrowRight" size={ 14 } />
			</a>
		</section>
	);
}

/* ------------------------------------------------------------------- FAQ */

function Faq() {
	const [ open, setOpen ] = useState( 0 );

	return (
		<section className="ai1wp-gs-section ai1wp-gs-narrow">
			<Heading
				title={ __(
					'Questions worth asking',
					'all-in-one-wp-preloader'
				) }
				text={ __(
					'What the preloader does, and what it leaves alone.',
					'all-in-one-wp-preloader'
				) }
			/>
			<div className="ai1wp-gs-card ai1wp-gs-accordion">
				{ getFaqs().map( ( { q, a }, index ) => {
					const isOpen = open === index;
					return (
						<div
							key={ q }
							className={ `ai1wp-gs-accordion__item ${
								isOpen ? 'is-open' : ''
							}` }
						>
							<h3>
								<button
									type="button"
									aria-expanded={ isOpen }
									aria-controls={ `ai1wp-gs-faq-${ index }` }
									onClick={ () =>
										setOpen( isOpen ? -1 : index )
									}
								>
									{ q }
									<Icon name="chevronDown" />
								</button>
							</h3>
							<div
								id={ `ai1wp-gs-faq-${ index }` }
								className="ai1wp-gs-accordion__body"
								hidden={ ! isOpen }
							>
								<p>{ a }</p>
							</div>
						</div>
					);
				} ) }
			</div>
			<p className="ai1wp-gs-after">
				{ __( 'Still stuck?', 'all-in-one-wp-preloader' ) }{ ' ' }
				<a
					href={ SUPPORT_URL }
					target="_blank"
					rel="noopener noreferrer"
				>
					{ __(
						'Ask on the support forum',
						'all-in-one-wp-preloader'
					) }
				</a>
			</p>
		</section>
	);
}

/* ------------------------------------------------------------ What's new */

function WhatsNew() {
	return (
		<section className="ai1wp-gs-section ai1wp-gs-narrow">
			<Heading
				title={ __(
					'What’s new in All-in-One WP Preloader',
					'all-in-one-wp-preloader'
				) }
				text={ sprintf(
					/* translators: %s: plugin version */
					__(
						'The latest releases, newest first. You are on version %s.',
						'all-in-one-wp-preloader'
					),
					version
				) }
			/>
			<div className="ai1wp-gs-card ai1wp-gs-releases">
				{ getReleases().map( ( release ) => (
					<div key={ release.version } className="ai1wp-gs-release">
						<div className="ai1wp-gs-release__meta">
							<strong>{ release.version }</strong>
							{ release.version === version && (
								<span className="ai1wp-gs-installed">
									{ __(
										'Installed',
										'all-in-one-wp-preloader'
									) }
								</span>
							) }
						</div>
						<ul>
							{ release.items.map( ( [ type, text ] ) => (
								<li key={ text }>
									<span
										className={ `ai1wp-gs-badge ai1wp-gs-badge--${ type }` }
									>
										{ getBadgeLabel( type ) }
									</span>
									<span>{ text }</span>
								</li>
							) ) }
						</ul>
					</div>
				) ) }
			</div>
		</section>
	);
}

/* ------------------------------------------------------------------ Page */

export default function GettingStarted() {
	const [ tab, setTab ] = useState( getInitialTab );
	const [ guide, setGuide ] = useState( getInitialGuide );

	// Keep the tab ( and open tutorial ) in the URL so it survives a reload.
	useEffect( () => {
		const url = new URL( window.location.href );
		if ( tab === 'overview' ) {
			url.searchParams.delete( 'tab' );
		} else {
			url.searchParams.set( 'tab', tab );
		}
		if ( tab === 'tutorials' ) {
			url.searchParams.set( 'guide', guide );
		} else {
			url.searchParams.delete( 'guide' );
		}
		window.history.replaceState( null, '', url.toString() );
	}, [ tab, guide ] );

	// Top of the panel, below the admin bar and the sticky tab bar.
	const panelTop = () => {
		const hero = document.querySelector( '.ai1wp-gs-hero' );
		return hero
			? hero.getBoundingClientRect().bottom + window.scrollY - 80
			: 0;
	};

	const changeTab = ( next ) => {
		setTab( next );
		if ( window.scrollY > panelTop() ) {
			window.scrollTo( { top: panelTop(), behavior: 'smooth' } );
		}
	};

	// Opening a tutorial always scrolls to it, even from the hero.
	const openTutorial = ( id ) => {
		setGuide( id );
		setTab( 'tutorials' );
		window.scrollTo( { top: panelTop(), behavior: 'smooth' } );
	};

	return (
		<div className="ai1wp-gs">
			<Hero openTutorial={ openTutorial } />
			<TabNav tab={ tab } setTab={ changeTab } />
			<div
				id="ai1wp-gs-panel"
				className="ai1wp-gs-body"
				role="tabpanel"
				aria-labelledby={ `ai1wp-gs-tab-${ tab }` }
			>
				{ tab === 'overview' && (
					<>
						<Setup />
						<Steps />
						<Designs />
						<section className="ai1wp-gs-section">
							<Heading
								title={ __(
									'Learn the preloader, step by step',
									'all-in-one-wp-preloader'
								) }
								text={ __(
									'Short tutorials that walk you through each setting.',
									'all-in-one-wp-preloader'
								) }
							/>
							<TutorialList openTutorial={ openTutorial } />
						</section>
						<Help setTab={ changeTab } />
						<Review />
					</>
				) }
				{ tab === 'tutorials' && (
					<Tutorials guide={ guide } setGuide={ setGuide } />
				) }
				{ tab === 'faq' && <Faq /> }
				{ tab === 'whats-new' && <WhatsNew /> }
			</div>
		</div>
	);
}
