import { Composition, Still } from 'remotion';
import { Promo } from './Promo';
import { Thumbnail } from './Thumbnail';
import { FPS, buildTimeline } from './timeline';

export const Root = () => (
	<>
		<Composition
			id="Promo"
			component={ Promo }
			durationInFrames={ buildTimeline( FPS ).durationInFrames }
			fps={ FPS }
			width={ 1920 }
			height={ 1080 }
		/>
		<Still id="Thumbnail" component={ Thumbnail } width={ 1280 } height={ 720 } />
	</>
);
