import { FONT } from '../theme';

/**
 * Browser window mockup. Children fill the page area.
 */
export const Browser = ( {
	width,
	height,
	url,
	scale = 1,
	loading = 0,
	style,
	children,
} ) => {
	const bar = 44 * scale;
	return (
		<div
			style={ {
				width,
				height,
				borderRadius: 14 * scale,
				overflow: 'hidden',
				background: '#fff',
				boxShadow: `0 ${ 30 * scale }px ${ 80 * scale }px rgba(17, 12, 70, 0.35), 0 0 0 1px rgba(255,255,255,0.08)`,
				display: 'flex',
				flexDirection: 'column',
				fontFamily: FONT,
				...style,
			} }
		>
			<div
				style={ {
					height: bar,
					flexShrink: 0,
					background: '#f2f3f7',
					display: 'flex',
					alignItems: 'center',
					gap: 14 * scale,
					padding: `0 ${ 18 * scale }px`,
					position: 'relative',
				} }
			>
				<div style={ { display: 'flex', gap: 8 * scale } }>
					{ [ '#ff5f57', '#febc2e', '#28c840' ].map( ( color ) => (
						<div
							key={ color }
							style={ {
								width: 12 * scale,
								height: 12 * scale,
								borderRadius: '50%',
								background: color,
							} }
						/>
					) ) }
				</div>
				<div
					style={ {
						flex: 1,
						height: 26 * scale,
						borderRadius: 13 * scale,
						background: '#fff',
						display: 'flex',
						alignItems: 'center',
						padding: `0 ${ 14 * scale }px`,
						fontSize: 14 * scale,
						color: '#5f6368',
						gap: 8 * scale,
						overflow: 'hidden',
						whiteSpace: 'nowrap',
					} }
				>
					<LockIcon size={ 12 * scale } />
					{ url }
				</div>
				{ /* Native browser loading bar */ }
				{ loading > 0 && loading < 1 && (
					<div
						style={ {
							position: 'absolute',
							left: 0,
							bottom: 0,
							height: 3 * scale,
							width: `${ loading * 100 }%`,
							background: '#3858e9',
						} }
					/>
				) }
			</div>
			<div style={ { position: 'relative', flex: 1, overflow: 'hidden' } }>
				{ children }
			</div>
		</div>
	);
};

const LockIcon = ( { size } ) => (
	<svg width={ size } height={ size } viewBox="0 0 12 12">
		<rect x="2" y="5" width="8" height="6" rx="1.5" fill="#5f6368" />
		<path d="M3.8 5V3.6a2.2 2.2 0 0 1 4.4 0V5" fill="none" stroke="#5f6368" strokeWidth="1.3" />
	</svg>
);
