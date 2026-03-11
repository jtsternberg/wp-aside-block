import { registerBlockType } from '@wordpress/blocks';
import {
	InspectorControls,
	InnerBlocks,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	RangeControl,
	__experimentalUnitControl as UnitControl,
	__experimentalDivider as Divider,
} from '@wordpress/components';

import './index.css';
import './style.scss';

const UNITS = [ 'px', '%', 'rem', 'em', 'vw' ];

function LenControl( { label, value, unit, onChangeValue, onChangeUnit, min = -500, max = 1000 } ) {
	return (
		<div className="jt-aside-lencontrol">
			<UnitControl
				label={ label }
				value={ value }
				onChange={ ( next ) => onChangeValue( Number( next ) ) }
				units={ UNITS.map( ( u ) => ( { value: u, label: u } ) ) }
				unit={ unit }
				onUnitChange={ onChangeUnit }
				min={ min }
				max={ max }
			/>
		</div>
	);
}

registerBlockType( 'jtsternberg/aside', {
	edit( { attributes, setAttributes } ) {
		const {
			variant,
			float,
			widthValue,
			widthUnit,
			minWidthValue,
			minWidthUnit,
			maxWidthValue,
			maxWidthUnit,
			offsetValue,
			offsetUnit,
			mobileBehavior,
			mobileBreakpoint,
		} = attributes;

		const className = [
			`is-variant-${ variant }`,
			`is-float-${ float }`,
			`is-mobile-${ mobileBehavior }`,
		].join( ' ' );

		const style = {
			'--jt-aside-width': `${ widthValue }${ widthUnit }`,
			'--jt-aside-offset': `${ offsetValue }${ offsetUnit }`,
			'--jt-aside-breakpoint': `${ mobileBreakpoint }px`,
		};

		if ( Number( minWidthValue ) > 0 ) style[ '--jt-aside-min-width' ] = `${ minWidthValue }${ minWidthUnit }`;
		if ( Number( maxWidthValue ) > 0 ) style[ '--jt-aside-max-width' ] = `${ maxWidthValue }${ maxWidthUnit }`;

		const blockProps = useBlockProps( { className, style } );

		const showFloatControls = float !== 'none';

		return (
			<>
				<InspectorControls>
					<PanelBody title="Aside settings">
						<SelectControl
							label="Variant"
							value={ variant }
							options={ [
								{ label: 'Default', value: 'default' },
								{ label: 'Info', value: 'info' },
								{ label: 'Tip', value: 'tip' },
								{ label: 'Warning', value: 'warning' },
								{ label: 'Quote', value: 'quote' },
							] }
							onChange={ ( value ) => setAttributes( { variant: value } ) }
						/>

						<Divider />

						<SelectControl
							label="Float"
							value={ float }
							options={ [
								{ label: 'None (inline)', value: 'none' },
								{ label: 'Float left', value: 'left' },
								{ label: 'Float right', value: 'right' },
							] }
							onChange={ ( value ) => setAttributes( { float: value } ) }
						/>

						{ showFloatControls && (
							<>
								<LenControl
									label="Width"
									value={ widthValue }
									unit={ widthUnit }
									min={ 120 }
									max={ 800 }
									onChangeValue={ ( v ) => setAttributes( { widthValue: v } ) }
									onChangeUnit={ ( u ) => setAttributes( { widthUnit: u } ) }
								/>

								<LenControl
									label="Offset (outer side)"
									value={ offsetValue }
									unit={ offsetUnit }
									min={ -400 }
									max={ 400 }
									onChangeValue={ ( v ) => setAttributes( { offsetValue: v } ) }
									onChangeUnit={ ( u ) => setAttributes( { offsetUnit: u } ) }
								/>

								<LenControl
									label="Min width (0 = off)"
									value={ minWidthValue }
									unit={ minWidthUnit }
									min={ 0 }
									max={ 800 }
									onChangeValue={ ( v ) => setAttributes( { minWidthValue: v } ) }
									onChangeUnit={ ( u ) => setAttributes( { minWidthUnit: u } ) }
								/>

								<LenControl
									label="Max width (0 = off)"
									value={ maxWidthValue }
									unit={ maxWidthUnit }
									min={ 0 }
									max={ 1200 }
									onChangeValue={ ( v ) => setAttributes( { maxWidthValue: v } ) }
									onChangeUnit={ ( u ) => setAttributes( { maxWidthUnit: u } ) }
								/>

								<Divider />

								<SelectControl
									label="Mobile behavior"
									value={ mobileBehavior }
									options={ [
										{ label: 'Inline (full width)', value: 'inline' },
										{ label: 'Keep float (not recommended)', value: 'keep-float' },
									] }
									onChange={ ( value ) => setAttributes( { mobileBehavior: value } ) }
								/>

								<RangeControl
									label="Mobile breakpoint (px)"
									value={ mobileBreakpoint }
									min={ 360 }
									max={ 1200 }
									onChange={ ( value ) => setAttributes( { mobileBreakpoint: value } ) }
								/>
							</>
						) }
					</PanelBody>
				</InspectorControls>

				<aside { ...blockProps }>
					<InnerBlocks
						templateLock={ false }
						renderAppender={ InnerBlocks.ButtonBlockAppender }
					/>
				</aside>
			</>
		);
	},
} );