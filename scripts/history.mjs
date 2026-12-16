const retentionMs = 400 * 24 * 60 * 60 * 1000;

export function retainSnapshots(snapshots, nextSnapshot) {
  // A delayed scheduled run can land on the same UTC date as the next run.
  // Only an exact replay of a capture should replace an existing measurement.
  const nextTime = Date.parse(nextSnapshot.capturedAt);
  return snapshots.filter(({ capturedAt }) => {
    const time = Date.parse(capturedAt);
    return time >= nextTime - retentionMs && time !== nextTime;
  }).concat(nextSnapshot).sort((a, b) => Date.parse(a.capturedAt) - Date.parse(b.capturedAt));
}
