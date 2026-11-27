package com.factronics.hub.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.factronics.hub.R
import com.factronics.hub.ui.theme.FactronicsTheme
import com.factronics.hub.ui.theme.Ink
import com.factronics.hub.ui.theme.Line
import com.factronics.hub.ui.theme.Panel
import com.factronics.hub.ui.theme.PanelRaised
import com.factronics.hub.ui.theme.Signal
import com.factronics.hub.ui.theme.Success
import com.factronics.hub.ui.theme.TextMuted
import com.factronics.hub.ui.theme.TextPrimary

@Composable
fun AcademyHome(modifier: Modifier = Modifier) {
    Scaffold(
        modifier = modifier.fillMaxSize(),
        containerColor = MaterialTheme.colorScheme.background,
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 24.dp, vertical = 20.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 720.dp),
            ) {
                BrandBar()
                Spacer(Modifier.height(40.dp))
                Text(
                    text = stringResource(R.string.academy_kicker),
                    style = MaterialTheme.typography.labelSmall,
                    color = Signal,
                )
                Spacer(Modifier.height(12.dp))
                Text(
                    text = stringResource(R.string.academy_title),
                    style = MaterialTheme.typography.displayLarge,
                    color = TextPrimary,
                )
                Spacer(Modifier.height(12.dp))
                Text(
                    text = stringResource(R.string.academy_subtitle),
                    style = MaterialTheme.typography.bodyLarge,
                    color = TextMuted,
                )
                Spacer(Modifier.height(24.dp))
                HazardBar()
                Spacer(Modifier.height(24.dp))

                Surface(
                    color = Panel,
                    shape = RoundedCornerShape(20.dp),
                    border = BorderStroke(1.dp, Line),
                ) {
                    Column(Modifier.padding(20.dp)) {
                        Text(
                            text = stringResource(R.string.card_kicker),
                            style = MaterialTheme.typography.labelSmall,
                            color = Signal,
                        )
                        Spacer(Modifier.height(8.dp))
                        Text(
                            text = stringResource(R.string.card_title),
                            style = MaterialTheme.typography.headlineMedium,
                            color = TextPrimary,
                        )
                        Spacer(Modifier.height(8.dp))
                        Text(
                            text = stringResource(R.string.card_body),
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextMuted,
                        )
                        Spacer(Modifier.height(20.dp))
                        StatusRow(
                            label = stringResource(R.string.status_phase_label),
                            value = stringResource(R.string.status_phase_value),
                        )
                        StatusRow(
                            label = stringResource(R.string.status_android_label),
                            value = stringResource(R.string.status_android_value),
                        )
                        StatusRow(
                            label = stringResource(R.string.status_package_label),
                            value = stringResource(R.string.status_package_value),
                        )
                        StatusRow(
                            label = stringResource(R.string.status_backend_label),
                            value = stringResource(R.string.status_backend_value),
                        )
                        StatusRow(
                            label = stringResource(R.string.status_license_label),
                            value = stringResource(R.string.status_license_value),
                            last = true,
                        )
                    }
                }

                Spacer(Modifier.height(20.dp))
                Text(
                    text = stringResource(R.string.academy_body),
                    style = MaterialTheme.typography.bodyMedium,
                    color = TextMuted,
                )

                Spacer(Modifier.height(24.dp))
                Text(
                    text = stringResource(R.string.foundation_title),
                    style = MaterialTheme.typography.labelMedium,
                    color = TextPrimary,
                )
                Spacer(Modifier.height(12.dp))
                FoundationRow(stringResource(R.string.foundation_1))
                FoundationRow(stringResource(R.string.foundation_2))
                FoundationRow(stringResource(R.string.foundation_3))

                Spacer(Modifier.height(32.dp))
                HorizontalDivider(color = Line)
                Spacer(Modifier.height(16.dp))
                Text(
                    text = stringResource(R.string.footer),
                    style = MaterialTheme.typography.bodyMedium,
                    color = TextMuted,
                )
                Spacer(Modifier.height(4.dp))
                Text(
                    text = stringResource(R.string.footer_note),
                    style = MaterialTheme.typography.labelSmall,
                    color = TextMuted,
                )
                Spacer(Modifier.height(24.dp))
            }
        }
    }
}

@Composable
private fun BrandBar() {
    Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            modifier = Modifier
                .size(46.dp)
                .clip(RoundedCornerShape(14.dp))
                .background(Signal),
            contentAlignment = Alignment.Center,
        ) {
            Text(
                text = "F",
                color = Ink,
                fontSize = 26.sp,
                fontWeight = FontWeight.Black,
            )
        }
        Spacer(Modifier.width(12.dp))
        Column {
            Text(
                text = stringResource(R.string.wordmark),
                style = MaterialTheme.typography.labelSmall,
                color = TextPrimary,
            )
            Text(
                text = stringResource(R.string.wordmark_sub),
                style = MaterialTheme.typography.labelSmall,
                color = TextMuted,
            )
        }
        Spacer(Modifier.weight(1f))
        Box(
            modifier = Modifier
                .clip(RoundedCornerShape(8.dp))
                .background(PanelRaised)
                .padding(horizontal = 10.dp, vertical = 6.dp),
        ) {
            Text(
                text = stringResource(R.string.version_chip),
                style = MaterialTheme.typography.labelSmall,
                color = TextMuted,
            )
        }
    }
}

@Composable
private fun HazardBar() {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .height(6.dp)
            .clip(RoundedCornerShape(3.dp)),
    ) {
        repeat(22) { index ->
            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxSize()
                    .background(if (index % 2 == 0) Signal else Ink),
            )
        }
    }
}

@Composable
private fun StatusRow(label: String, value: String, last: Boolean = false) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 10.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = TextMuted,
            modifier = Modifier.padding(end = 16.dp),
        )
        Text(
            text = value,
            style = MaterialTheme.typography.bodyMedium,
            color = TextPrimary,
            textAlign = TextAlign.End,
            fontFamily = FontFamily.Monospace,
        )
    }
    if (!last) {
        HorizontalDivider(color = Line)
    }
}

@Composable
private fun FoundationRow(text: String) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            modifier = Modifier
                .size(8.dp)
                .clip(RoundedCornerShape(2.dp))
                .background(Success),
        )
        Spacer(Modifier.width(10.dp))
        Text(
            text = text,
            style = MaterialTheme.typography.bodyMedium,
            color = TextMuted,
        )
    }
}

@Preview(showBackground = true, backgroundColor = 0xFF08101C)
@Composable
private fun AcademyHomePreview() {
    FactronicsTheme {
        AcademyHome()
    }
}
