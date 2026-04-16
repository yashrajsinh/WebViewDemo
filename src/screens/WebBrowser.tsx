import { View, Text, TouchableOpacity, Alert } from 'react-native';
import React, { useRef, useState } from 'react';
//web view
import { WebView } from 'react-native-webview';
import type { WebView as WebViewType } from 'react-native-webview';

type Props = {};

const WebBrowser = (props: Props) => {
  //hooks
  const webRef = useRef<WebViewType>(null);
  const [canGoback, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const html = `
  <h2>Test Messaging</h2>
  <button onclick="window.ReactNativeWebView.postMessage('Hello RN')">
    Send Message
  </button>
`;

  return (
    <View style={{ flex: 1 }}>
      {/* BUTTONS */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        <TouchableOpacity
          onPress={() => webRef.current?.goBack()}
          disabled={!canGoback}
        >
          <Text>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            webRef.current?.injectJavaScript(`alert("Hola from RN")`)
          }
        >
          <Text>Send Web</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => webRef.current?.goForward()}
          disabled={!canGoForward}
        >
          <Text>Forward</Text>
        </TouchableOpacity>
      </View>
      {/* WEBVIEW */}
      <WebView
        ref={webRef}
        source={{ uri: 'https://www.youtube.com' }}
        startInLoadingState={true} //webview built in loader
        //communication between web and JS app
        onMessage={event => {
          Alert.alert('Message from the web: ', event.nativeEvent.data);
        }}
        onNavigationStateChange={navState => {
          setCanGoBack(navState.canGoBack);
          setCanGoForward(navState.canGoForward);
          //check url Chnage
          if (navState.url.includes('watch')) {
            Alert.alert('Video opened !', navState.url);
          }
        }}
      />
    </View>
  );
};

export default WebBrowser;
