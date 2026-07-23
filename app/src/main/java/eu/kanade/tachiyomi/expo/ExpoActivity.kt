package eu.kanade.tachiyomi.expo

import android.os.Bundle
import dev.expo.brownfield.BrownfieldActivity

/**
 * Hosts the Expo React Native screen shipped inside the isolated fused AAR.
 * [BrownfieldActivity] handles configuration changes and native back presses.
 */
class ExpoActivity : BrownfieldActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        showReactNativeFragment()
    }
}
