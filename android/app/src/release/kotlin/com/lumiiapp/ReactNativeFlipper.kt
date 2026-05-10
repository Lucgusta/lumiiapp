package com.lumiiapp

import android.content.Context
import com.facebook.react.ReactInstanceManager

/**
 * Class responsible for loading Flipper inside your React Native application. This is the release
 * flavor of this class.
 */
object ReactNativeFlipper {
  fun initializeFlipper(context: Context, reactInstanceManager: ReactInstanceManager) {
    // Do nothing as we don't want to initialize Flipper on Release builds.
  }
}
