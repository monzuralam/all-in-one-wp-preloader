import { Config } from '@remotion/cli/config';

Config.setEntryPoint( './src/index.js' );
Config.setVideoImageFormat( 'jpeg' );
Config.setJpegQuality( 95 );
Config.setOverwriteOutput( true );
