import notifee, { TriggerType, AndroidImportance } from '@notifee/react-native';

export const programmerRappel = async (service, dateRdv, heureRdv) => {
  // Demander la permission (pour Android 13+)
  await notifee.requestPermission();

  // Créer un canal de notification pour Android
  const channelId = await notifee.createChannel({
    id: 'rappel_rdv',
    name: 'Rappels de rendez-vous',
    importance: AndroidImportance.HIGH,
  });

  // Calculer le moment de la notification
  const dateHeureRdv = new Date(`${dateRdv}T${heureRdv}`);
  
  // 👇 MODIFICATION POUR LE TEST : Rappel 10 secondes avant le RDV 👇
  const dateRappel = new Date(dateHeureRdv.getTime() - 10 * 1000); 
  
  // Si la date est déjà passée, on ne programme pas
  if (dateRappel <= new Date()) {
    console.log("Le rappel est dans le passé, il ne sera pas programmé.");
    return;
  }

  // Programmer la notification
  await notifee.createTriggerNotification(
    {
      title: 'Rappel de rendez-vous',
      body: `N'oubliez pas votre RDV : ${service} à ${heureRdv.substring(0, 5)}`,
      android: { channelId },
    },
    {
      type: TriggerType.TIMESTAMP,
      timestamp: dateRappel.getTime(),
    }
  );
  
  console.log("✅ Rappel programmé avec succès !");
};
