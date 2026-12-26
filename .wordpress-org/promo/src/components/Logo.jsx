import { LOGO_GRADIENT } from '../theme';

/**
 * "Your logo" mark used inside the loaders and on the demo site.
 */
export const Logo = ( { size = 80, style } ) => (
	<div
		style={ {
			width: size,
			height: size,
			borderRadius: size * 0.26,
			background: LOGO_GRADIENT,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			flexShrink: 0,
			boxShadow: `0 ${ size * 0.08 }px ${ size * 0.25 }px rgba(56, 88, 233, 0.25)`,
			...style,
		} }
	>
		<div
			style={ {
				width: size * 0.34,
				height: size * 0.34,
				borderRadius: '50%',
				background: '#fff',
			} }
		/>
	</div>
);

/**
 * Plugin icon: spinner ring around a logo square ( same as .wordpress-org/icon.svg ).
 * `draw` ( 0..1 ) draws the ring in, `spin` rotates the arc in degrees.
 */
export const PluginIcon = ( { size = 160, draw = 1, spin = 0, glass = false } ) => {
	const r = 70;
	const circumference = 2 * Math.PI * r;
	return (
		<svg width={ size } height={ size } viewBox="0 0 256 256">
			<defs>
				<linearGradient id="icon-bg" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor="#3858e9" />
					<stop offset="1" stopColor="#9b51e0" />
				</linearGradient>
			</defs>
			<rect
				width="256"
				height="256"
				rx="56"
				fill={ glass ? 'rgba(255,255,255,0.14)' : 'url(#icon-bg)' }
				stroke={ glass ? 'rgba(255,255,255,0.35)' : 'none' }
				strokeWidth="2"
			/>
			<circle cx="128" cy="128" r={ r } fill="none" stroke="#fff" strokeOpacity={ 0.25 * draw } strokeWidth="18" />
			<circle
				cx="128"
				cy="128"
				r={ r }
				fill="none"
				stroke="#fff"
				strokeWidth="18"
				strokeLinecap="round"
				strokeDasharray={ `${ circumference * 0.25 * draw } ${ circumference }` }
				transform={ `rotate(${ -90 + spin } 128 128)` }
			/>
			<rect
				x={ 128 - 22 * draw }
				y={ 128 - 22 * draw }
				width={ 44 * draw }
				height={ 44 * draw }
				rx={ 12 * draw }
				fill="#fff"
			/>
		</svg>
	);
};
