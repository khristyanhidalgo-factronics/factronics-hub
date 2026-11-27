package com.factronics.hub

import org.junit.Assert.assertEquals
import org.junit.Test

class AppIdentityTest {
    @Test
    fun androidContractIsStable() {
        assertEquals("com.factronics.hub", AppIdentity.packageName)
        assertEquals("Factronics Academy VJ", AppIdentity.displayName)
        assertEquals("F0", AppIdentity.phase)
        assertEquals("0.1.0-f0", AppIdentity.versionName)
    }
}
