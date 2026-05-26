import React, { Component } from 'react';
import {
  StyleSheet,
  PanResponder,
  View,
  Platform,
  I18nManager,
  ImageBackground,
  ViewStyle,
  ImageSourcePropType,
  PanResponderGestureState,
  PanResponderInstance,
} from 'react-native';

// ==================== Utility Functions ====================

const closest = (array: number[], n: number): number => {
  let minI = 0;
  let maxI = array.length - 1;

  if (array[minI] > n) return minI;
  if (array[maxI] < n) return maxI;
  if (array[minI] <= n && n <= array[maxI]) {
    let closestIndex: number | null = null;

    while (closestIndex === null) {
      const midI = Math.round((minI + maxI) / 2);
      const midVal = array[midI];

      if (midVal === n) {
        closestIndex = midI;
      } else if (maxI === minI + 1) {
        const deltaMin = Math.abs(array[minI] - n);
        const deltaMax = Math.abs(array[maxI] - n);
        closestIndex = deltaMax <= deltaMin ? maxI : minI;
      } else if (midVal < n) {
        minI = midI;
      } else {
        maxI = midI;
      }
    }

    return closestIndex;
  }

  return -1;
};

const valueToPosition = (value: number, valuesArray: number[], sliderLength: number): number => {
  const index = closest(valuesArray, value);
  const arrLength = valuesArray.length - 1;
  const validIndex = index === -1 ? arrLength : index;
  return (sliderLength * validIndex) / arrLength;
};

const positionToValue = (
  position: number,
  valuesArray: number[],
  sliderLength: number,
): number | null => {
  if (position < 0 || sliderLength < position) return null;

  const arrLength = valuesArray.length - 1;
  const index = (arrLength * position) / sliderLength;
  return valuesArray[Math.round(index)];
};

const createArray = (start: number, end: number, step: number): number[] => {
  if (!step) return [];

  const direction = start - end > 0 ? -1 : 1;
  const length = Math.abs((start - end) / step) + 1;
  const result: number[] = [];

  for (let i = 0; i < length; i++) {
    result.push(start + i * Math.abs(step) * direction);
  }

  return result;
};

// ==================== Types ====================

interface TouchDimensions {
  height: number;
  width: number;
  borderRadius: number;
  slipDisplacement: number;
}

interface MarkerProps {
  enabled: boolean;
  pressed: boolean;
  markerStyle?: ViewStyle;
  pressedMarkerStyle?: ViewStyle;
  disabledMarkerStyle?: ViewStyle;
  currentValue: number;
  valuePrefix?: string;
  valueSuffix?: string;
}

interface LabelProps {
  oneMarkerValue: number;
  twoMarkerValue?: number;
  oneMarkerLeftPosition: number;
  twoMarkerLeftPosition?: number;
  oneMarkerPressed: boolean;
  twoMarkerPressed: boolean;
}

export interface MultiSliderProps {
  values: number[];
  onValuesChangeStart?: () => void;
  onValuesChange?: (values: number[]) => void;
  onValuesChangeFinish?: (values: number[]) => void;
  onMarkersPosition?: (positions: (number | undefined)[]) => void;
  step?: number;
  min?: number;
  max?: number;
  touchDimensions?: TouchDimensions;
  customMarker?: React.ComponentType<MarkerProps>;
  customMarkerLeft?: React.ComponentType<MarkerProps>;
  customMarkerRight?: React.ComponentType<MarkerProps>;
  customLabel?: React.ComponentType<LabelProps>;
  markerOffsetX?: number;
  markerOffsetY?: number;
  sliderLength?: number;
  onToggleOne?: () => void;
  onToggleTwo?: () => void;
  enabledOne?: boolean;
  enabledTwo?: boolean;
  allowOverlap?: boolean;
  snapped?: boolean;
  vertical?: boolean;
  minMarkerOverlapDistance?: number;
  selectedStyle?: ViewStyle;
  unselectedStyle?: ViewStyle;
  containerStyle?: ViewStyle;
  trackStyle?: ViewStyle;
  markerContainerStyle?: ViewStyle;
  markerStyle?: ViewStyle;
  pressedMarkerStyle?: ViewStyle;
  disabledMarkerStyle?: ViewStyle;
  valuePrefix?: string;
  valueSuffix?: string;
  enableLabel?: boolean;
  isMarkersSeparated?: boolean;
  imageBackgroundSource?: ImageSourcePropType;
  optionsArray?: number[];
}

interface MultiSliderState {
  pressedOne: boolean;
  valueOne: number;
  valueTwo?: number;
  pastOne: number;
  pastTwo?: number;
  positionOne: number;
  positionTwo?: number;
  onePressed: boolean;
  twoPressed: boolean;
}

// ==================== Default Marker ====================

class DefaultMarker extends Component<MarkerProps> {
  render() {
    const { enabled, pressed, markerStyle, pressedMarkerStyle, disabledMarkerStyle } = this.props;

    return (
      <View
        style={
          enabled
            ? [
                styles.markerStyle,
                markerStyle,
                pressed && styles.pressedMarkerStyle,
                pressed && pressedMarkerStyle,
              ]
            : [styles.markerStyle, styles.disabled, disabledMarkerStyle]
        }
      />
    );
  }
}

// ==================== Multi Slider Component ====================

export default class MultiSlider extends Component<MultiSliderProps, MultiSliderState> {
  static defaultProps: Partial<MultiSliderProps> = {
    values: [0],
    onValuesChangeStart: () => {},
    onValuesChange: () => {},
    onValuesChangeFinish: () => {},
    onMarkersPosition: () => {},
    step: 1,
    min: 0,
    max: 10,
    touchDimensions: {
      height: 50,
      width: 50,
      borderRadius: 15,
      slipDisplacement: 200,
    },
    customMarker: DefaultMarker,
    customMarkerLeft: DefaultMarker,
    customMarkerRight: DefaultMarker,
    markerOffsetX: 0,
    markerOffsetY: 0,
    sliderLength: 280,
    enabledOne: true,
    enabledTwo: true,
    allowOverlap: false,
    snapped: false,
    vertical: false,
    minMarkerOverlapDistance: 0,
  };

  private optionsArray: number[];
  private stepLength: number;
  private _panResponderOne: PanResponderInstance;
  private _panResponderTwo: PanResponderInstance;
  private _panResponderBetween: PanResponderInstance;
  private _markerOne?: View;
  private _markerTwo?: View;

  constructor(props: MultiSliderProps) {
    super(props);

    const { min = 0, max = 10, step = 1, sliderLength = 280 } = props;

    this.optionsArray = props.optionsArray || createArray(min, max, step);
    this.stepLength = sliderLength / this.optionsArray.length;

    const initialValues = props.values.map(value =>
      valueToPosition(value, this.optionsArray, sliderLength),
    );

    this.state = {
      pressedOne: true,
      valueOne: props.values[0],
      valueTwo: props.values[1],
      pastOne: initialValues[0],
      pastTwo: initialValues[1],
      positionOne: initialValues[0],
      positionTwo: initialValues[1],
      onePressed: false,
      twoPressed: false,
    };

    this._panResponderOne = this.createPanResponder(this.startOne, this.moveOne, this.endOne);
    this._panResponderTwo = this.createPanResponder(this.startTwo, this.moveTwo, this.endTwo);
    this._panResponderBetween = this.createPanResponder(
      () => {
        this.startOne();
        this.startTwo();
      },
      (gestureState: PanResponderGestureState) => {
        this.moveOne(gestureState);
        this.moveTwo(gestureState);
      },
      (gestureState: PanResponderGestureState) => {
        this.endOne(gestureState);
        this.endTwo(gestureState);
      },
    );
  }

  private createPanResponder = (
    start: () => void,
    move: (gestureState: PanResponderGestureState) => void,
    end: (gestureState: PanResponderGestureState) => void,
  ): PanResponderInstance => {
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onStartShouldSetPanResponderCapture: () => true,
      onMoveShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponderCapture: () => true,
      onPanResponderGrant: () => start(),
      onPanResponderMove: (_, gestureState) => move(gestureState),
      onPanResponderTerminationRequest: () => false,
      onPanResponderRelease: (_, gestureState) => end(gestureState),
      onPanResponderTerminate: (_, gestureState) => end(gestureState),
      onShouldBlockNativeResponder: () => true,
    });
  };

  private startOne = () => {
    const { enabledOne = true, onValuesChangeStart = () => {} } = this.props;

    if (enabledOne) {
      onValuesChangeStart();
      this.setState(prevState => ({ onePressed: !prevState.onePressed }));
    }
  };

  private startTwo = () => {
    const { enabledTwo = true, onValuesChangeStart = () => {} } = this.props;

    if (enabledTwo) {
      onValuesChangeStart();
      this.setState(prevState => ({ twoPressed: !prevState.twoPressed }));
    }
  };

  private moveOne = (gestureState: PanResponderGestureState) => {
    const {
      enabledOne = true,
      vertical = false,
      allowOverlap = false,
      minMarkerOverlapDistance = 0,
      sliderLength = 280,
      snapped = false,
      touchDimensions = MultiSlider.defaultProps.touchDimensions!,
      onValuesChange = () => {},
      onMarkersPosition = () => {},
    } = this.props;

    if (!enabledOne) return;

    const accumDistance = vertical ? -gestureState.dy : gestureState.dx;
    const accumDistanceDisplacement = vertical ? gestureState.dx : gestureState.dy;

    const unconfined = I18nManager.isRTL
      ? this.state.pastOne - accumDistance
      : accumDistance + this.state.pastOne;

    const bottom = 0;
    const trueTop =
      (this.state.positionTwo ?? sliderLength) -
      (allowOverlap
        ? 0
        : minMarkerOverlapDistance > 0
          ? minMarkerOverlapDistance
          : this.stepLength);
    const top = trueTop === 0 ? 0 : trueTop;
    const confined = Math.max(bottom, Math.min(unconfined, top));
    const slipDisplacement = touchDimensions.slipDisplacement;

    if (Math.abs(accumDistanceDisplacement) < slipDisplacement || !slipDisplacement) {
      const value = positionToValue(confined, this.optionsArray, sliderLength);
      if (value === null) return;

      const snappedPosition = valueToPosition(value, this.optionsArray, sliderLength);
      const newPosition = snapped ? snappedPosition : confined;

      this.setState({ positionOne: newPosition });

      if (value !== this.state.valueOne) {
        this.setState({ valueOne: value }, () => {
          const change = [this.state.valueOne];
          if (this.state.valueTwo !== undefined) {
            change.push(this.state.valueTwo);
          }
          onValuesChange(change);
          onMarkersPosition([this.state.positionOne, this.state.positionTwo]);
        });
      }
    }
  };

  private moveTwo = (gestureState: PanResponderGestureState) => {
    const {
      enabledTwo = true,
      vertical = false,
      allowOverlap = false,
      minMarkerOverlapDistance = 0,
      sliderLength = 280,
      snapped = false,
      touchDimensions = MultiSlider.defaultProps.touchDimensions!,
      onValuesChange = () => {},
      onMarkersPosition = () => {},
    } = this.props;

    if (!enabledTwo) return;

    const accumDistance = vertical ? -gestureState.dy : gestureState.dx;
    const accumDistanceDisplacement = vertical ? gestureState.dx : gestureState.dy;

    const unconfined = I18nManager.isRTL
      ? (this.state.pastTwo ?? 0) - accumDistance
      : accumDistance + (this.state.pastTwo ?? 0);

    const bottom =
      this.state.positionOne +
      (allowOverlap
        ? 0
        : minMarkerOverlapDistance > 0
          ? minMarkerOverlapDistance
          : this.stepLength);
    const top = sliderLength;
    const confined = Math.max(bottom, Math.min(unconfined, top));
    const slipDisplacement = touchDimensions.slipDisplacement;

    if (Math.abs(accumDistanceDisplacement) < slipDisplacement || !slipDisplacement) {
      const value = positionToValue(confined, this.optionsArray, sliderLength);
      if (value === null) return;

      const snappedPosition = valueToPosition(value, this.optionsArray, sliderLength);
      const newPosition = snapped ? snappedPosition : confined;

      this.setState({ positionTwo: newPosition });

      if (value !== this.state.valueTwo) {
        this.setState({ valueTwo: value }, () => {
          onValuesChange([this.state.valueOne, this.state.valueTwo!]);
          onMarkersPosition([this.state.positionOne, this.state.positionTwo]);
        });
      }
    }
  };

  private endOne = (gestureState: PanResponderGestureState) => {
    const { onToggleOne, onValuesChangeFinish = () => {} } = this.props;

    if (gestureState.moveX === 0 && onToggleOne) {
      onToggleOne();
      return;
    }

    this.setState(
      prevState => ({
        pastOne: prevState.positionOne,
        onePressed: !prevState.onePressed,
      }),
      () => {
        const change = [this.state.valueOne];
        if (this.state.valueTwo !== undefined) {
          change.push(this.state.valueTwo);
        }
        onValuesChangeFinish(change);
      },
    );
  };

  private endTwo = (gestureState: PanResponderGestureState) => {
    const { onToggleTwo, onValuesChangeFinish = () => {} } = this.props;

    if (gestureState.moveX === 0 && onToggleTwo) {
      onToggleTwo();
      return;
    }

    this.setState(
      prevState => ({
        twoPressed: !prevState.twoPressed,
        pastTwo: prevState.positionTwo,
      }),
      () => {
        onValuesChangeFinish([this.state.valueOne, this.state.valueTwo!]);
      },
    );
  };

  componentDidUpdate(prevProps: MultiSliderProps, prevState: MultiSliderState) {
    const { positionOne, positionTwo, onePressed, twoPressed } = this.state;
    const { onMarkersPosition = () => {} } = this.props;

    if (typeof positionOne === 'undefined' && typeof positionTwo !== 'undefined') {
      return;
    }

    if (positionOne !== prevState.positionOne || positionTwo !== prevState.positionTwo) {
      onMarkersPosition([positionOne, positionTwo]);
    }

    if (onePressed || twoPressed) return;

    const { min = 0, max = 10, step = 1, values, sliderLength = 280, optionsArray } = this.props;

    const propsChanged =
      prevProps.min !== min ||
      prevProps.max !== max ||
      prevProps.step !== step ||
      prevProps.values[0] !== values[0] ||
      prevProps.sliderLength !== sliderLength ||
      prevProps.values[1] !== values[1];

    if (propsChanged) {
      this.optionsArray = optionsArray || createArray(min, max, step);
      this.stepLength = sliderLength / this.optionsArray.length;

      const positionOne = valueToPosition(values[0], this.optionsArray, sliderLength);
      const positionTwo = valueToPosition(values[1], this.optionsArray, sliderLength);

      this.setState({
        valueOne: values[0],
        pastOne: positionOne,
        positionOne,
        valueTwo: values[1],
        pastTwo: positionTwo,
        positionTwo,
      });
    }
  }

  render() {
    const { positionOne, positionTwo } = this.state;
    const {
      selectedStyle,
      unselectedStyle,
      sliderLength = 280,
      markerOffsetX = 0,
      markerOffsetY = 0,
      customMarker: Marker = DefaultMarker,
      customMarkerLeft: MarkerLeft = DefaultMarker,
      customMarkerRight: MarkerRight = DefaultMarker,
      isMarkersSeparated = false,
      touchDimensions = MultiSlider.defaultProps.touchDimensions!,
      containerStyle,
      trackStyle,
      markerContainerStyle,
      vertical = false,
      imageBackgroundSource,
      enabledOne = true,
      enabledTwo = true,
      markerStyle,
      pressedMarkerStyle,
      disabledMarkerStyle,
      valuePrefix,
      valueSuffix,
    } = this.props;

    const twoMarkers = this.props.values.length === 2;

    const trackOneLength = positionOne;
    const trackOneStyle = twoMarkers ? unselectedStyle : selectedStyle || styles.selectedTrack;
    const trackThreeLength = twoMarkers && positionTwo ? sliderLength - positionTwo : 0;
    const trackThreeStyle = unselectedStyle;
    const trackTwoLength = sliderLength - trackOneLength - trackThreeLength;
    const trackTwoStyle = twoMarkers ? selectedStyle || styles.selectedTrack : unselectedStyle;

    const { borderRadius = 0 } = touchDimensions;
    const touchStyle = { borderRadius };

    const markerContainerOne: ViewStyle = {
      top: markerOffsetY - 24,
      left: trackOneLength + markerOffsetX - 24,
    };

    const markerContainerTwo: ViewStyle = {
      top: markerOffsetY - 24,
      right: trackThreeLength - markerOffsetX - 24,
    };

    const containerStyles: ViewStyle[] = [styles.container];

    if (vertical) {
      containerStyles.push({ transform: [{ rotate: '-90deg' }] });
    }

    const body = (
      <>
        <View style={[styles.fullTrack, { width: sliderLength }]}>
          <View style={[styles.track, trackStyle, trackOneStyle, { width: trackOneLength }]} />
          <View
            style={[styles.track, trackStyle, trackTwoStyle, { width: trackTwoLength }]}
            {...(twoMarkers ? this._panResponderBetween.panHandlers : {})}
          />
          {twoMarkers && (
            <View
              style={[styles.track, trackStyle, trackThreeStyle, { width: trackThreeLength }]}
            />
          )}
          <View
            style={[
              styles.markerContainer,
              markerContainerOne,
              markerContainerStyle,
              positionOne > sliderLength / 2 && styles.topMarkerContainer,
            ]}>
            <View
              style={[styles.touch, touchStyle]}
              // ref={component => (this._markerOne = component ?? undefined)}
              {...this._panResponderOne.panHandlers}>
              {!isMarkersSeparated ? (
                <Marker
                  enabled={enabledOne}
                  pressed={this.state.onePressed}
                  markerStyle={markerStyle}
                  pressedMarkerStyle={pressedMarkerStyle}
                  disabledMarkerStyle={disabledMarkerStyle}
                  currentValue={this.state.valueOne}
                  valuePrefix={valuePrefix}
                  valueSuffix={valueSuffix}
                />
              ) : (
                <MarkerLeft
                  enabled={enabledOne}
                  pressed={this.state.onePressed}
                  markerStyle={markerStyle}
                  pressedMarkerStyle={pressedMarkerStyle}
                  disabledMarkerStyle={disabledMarkerStyle}
                  currentValue={this.state.valueOne}
                  valuePrefix={valuePrefix}
                  valueSuffix={valueSuffix}
                />
              )}
            </View>
          </View>
          {twoMarkers && positionOne !== sliderLength && (
            <View style={[styles.markerContainer, markerContainerTwo, markerContainerStyle]}>
              <View
                style={[styles.touch, touchStyle]}
                // ref={component => (this._markerTwo = component ?? undefined)}
                {...this._panResponderTwo.panHandlers}>
                {!isMarkersSeparated ? (
                  <Marker
                    pressed={this.state.twoPressed}
                    markerStyle={markerStyle}
                    pressedMarkerStyle={pressedMarkerStyle}
                    disabledMarkerStyle={disabledMarkerStyle}
                    currentValue={this.state.valueTwo!}
                    enabled={enabledTwo}
                    valuePrefix={valuePrefix}
                    valueSuffix={valueSuffix}
                  />
                ) : (
                  <MarkerRight
                    pressed={this.state.twoPressed}
                    markerStyle={markerStyle}
                    pressedMarkerStyle={pressedMarkerStyle}
                    disabledMarkerStyle={disabledMarkerStyle}
                    currentValue={this.state.valueTwo!}
                    enabled={enabledTwo}
                    valuePrefix={valuePrefix}
                    valueSuffix={valueSuffix}
                  />
                )}
              </View>
            </View>
          )}
        </View>
      </>
    );

    return (
      <View>
        {imageBackgroundSource ? (
          <ImageBackground
            source={imageBackgroundSource}
            style={[{ width: '100%', height: '100%' }, containerStyles]}>
            {body}
          </ImageBackground>
        ) : (
          <View style={containerStyles}>{body}</View>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    height: 50,
    justifyContent: 'center',
  },
  fullTrack: {
    flexDirection: 'row',
  },
  track: {
    ...Platform.select({
      ios: {
        height: 2,
        borderRadius: 2,
        backgroundColor: '#A7A7A7',
      },
      android: {
        height: 2,
        backgroundColor: '#CECECE',
      },
      web: {
        height: 2,
        borderRadius: 2,
        backgroundColor: '#A7A7A7',
      },
    }),
  },
  selectedTrack: {
    ...Platform.select({
      ios: {
        backgroundColor: '#095FFF',
      },
      android: {
        backgroundColor: '#0D8675',
      },
      web: {
        backgroundColor: '#095FFF',
      },
    }),
  },
  markerContainer: {
    position: 'absolute',
    width: 48,
    height: 48,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topMarkerContainer: {
    zIndex: 1,
  },
  touch: {
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'stretch',
    flex: 1,
  },
  markerStyle: {
    ...Platform.select({
      ios: {
        height: 15,
        width: 15,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: '#DDDDDD',
        backgroundColor: '#FFFFFF',
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowRadius: 1,
        shadowOpacity: 0.2,
      },
      android: {
        height: 15,
        width: 15,
        borderRadius: 12,
        backgroundColor: '#fff',
        elevation: 5,
        borderWidth: 1,
        borderColor: '#DDDDDD',
      },
      web: {
        height: 30,
        width: 30,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: '#DDDDDD',
        backgroundColor: '#FFFFFF',
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowRadius: 1,
        shadowOpacity: 0.2,
      },
    }),
  },
  pressedMarkerStyle: {
    ...Platform.select({
      android: {
        height: 15,
        width: 15,
        borderRadius: 20,
      },
    }),
  },
  disabled: {
    backgroundColor: '#d3d3d3',
  },
});
