import { useMemo } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from './components/Background';
import { Benefits } from './scenes/Benefits';
import { Brand } from './scenes/Brand';
import { Cta } from './scenes/Cta';
import { Customize } from './scenes/Customize';
import { Designs } from './scenes/Designs';
import { Hook } from './scenes/Hook';
import { Problem } from './scenes/Problem';
import { FONT } from './theme';
import { buildTimeline } from './timeline';

const SCENES = {
	hook: Hook,
	problem: Problem,
	brand: Brand,
	designs: Designs,
	customize: Customize,
	benefits: Benefits,
	cta: Cta,
};

// Small margins around each voiceover segment so words are not clipped ( seconds ).
const AUDIO_PRE = 0.05;
const AUDIO_POST = 0.15;

export const Promo = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const timeline = useMemo( () => buildTimeline( fps ), [ fps ] );
	const brandFrom = timeline.scenes.find( ( scene ) => scene.id === 'brand' ).from;

	return (
		<AbsoluteFill style={ { fontFamily: FONT, background: '#000' } }>
			<Background frame={ frame } brand={ frame >= brandFrom ? 1 : 0 } />

			{ timeline.scenes.map( ( scene ) => {
				const Scene = SCENES[ scene.id ];
				return (
					<Sequence key={ scene.id } name={ scene.id } from={ scene.from } durationInFrames={ scene.durationInFrames }>
						<Scene scene={ scene } />
					</Sequence>
				);
			} ) }

			{ /* Voiceover: each beat's segment of the recording starts with its beat. */ }
			{ timeline.audioFile &&
				timeline.scenes.flatMap( ( scene ) =>
					scene.beats
						.filter( ( beat ) => beat.audio )
						.map( ( beat, i ) => (
							<Sequence key={ `${ scene.id }-${ i }` } name={ `vo: ${ beat.text }` } from={ scene.from + beat.from } durationInFrames={ beat.durationInFrames }>
								<Audio
									src={ staticFile( timeline.audioFile ) }
									trimBefore={ Math.max( 0, Math.round( ( beat.audio.start - AUDIO_PRE ) * fps ) ) }
									trimAfter={ Math.round( ( beat.audio.end + AUDIO_POST ) * fps ) }
								/>
							</Sequence>
						) )
				) }
		</AbsoluteFill>
	);
};
