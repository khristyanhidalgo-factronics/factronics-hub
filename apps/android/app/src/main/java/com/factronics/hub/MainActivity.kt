package com.factronics.hub

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import com.factronics.hub.ui.AcademyHome
import com.factronics.hub.ui.theme.FactronicsTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            FactronicsTheme {
                AcademyHome()
            }
        }
    }
}
