import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { View } from 'react-native';

import { AppText, Button, Card, Screen } from '@/components';
import { plans } from '@/data/content';
import { colors, spacing } from '@/theme/tokens';

export default function MembershipScreen() {
  const [selected, setSelected] = useState('digital');
  const [confirmed, setConfirmed] = useState(false);
  return (
    <Screen>
      <View>
        <AppText variant="script">Invest in yourself</AppText>
        <AppText muted>Choose the support that fits this season of your life.</AppText>
      </View>
      <View style={{ gap: spacing.md }}>
        {plans.map((p) => (
          <Card key={p.id} glow={selected === p.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <AppText variant="title">{p.name}</AppText>
              <AppText variant="heading" color={colors.accent}>{p.price}<AppText variant="small" muted> / month</AppText></AppText>
            </View>
            {p.perks.map((perk) => (
              <View key={perk} style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
                <Ionicons name="checkmark" size={16} color={colors.accent} />
                <AppText variant="small">{perk}</AppText>
              </View>
            ))}
            <Button variant={selected === p.id ? 'primary' : 'secondary'} label={selected === p.id ? 'Selected' : `Choose ${p.name}`} onPress={() => { setSelected(p.id); setConfirmed(false); }} />
          </Card>
        ))}
      </View>
      <Button label="Continue" onPress={() => setConfirmed(true)} />
      {confirmed ? (
        <AppText variant="small" color={colors.accent} style={{ textAlign: 'center' }}>
          Prototype only. No payment was taken.
        </AppText>
      ) : null}
      <AppText variant="small" muted style={{ textAlign: 'center' }}>Prices are hypotheses for testing, not final.</AppText>
    </Screen>
  );
}
