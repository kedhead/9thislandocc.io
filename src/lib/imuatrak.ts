/** The club's ImuaTrak identifier, shared by every ImuaTrak link on the site. */
export const IMUATRAK_CLUB_ID = 'Tfdc1aX0u0eYc1xHnvrU';

/** Join link — the members area in app form. */
export const IMUATRAK_JOIN = `https://imuatrak.app/join/${IMUATRAK_CLUB_ID}`;

/** Public calendar feed for the club (JSON form adds `&format=json`). */
export const IMUATRAK_CALENDAR =
  `https://us-central1-imuatrak.cloudfunctions.net/clubCalendar?club=${IMUATRAK_CLUB_ID}`;

/** Embeddable drop-in form; submissions land in the ImuaTrak app. */
export const IMUATRAK_DROPIN = `https://imuatrak.app/embed/drop-in/${IMUATRAK_CLUB_ID}`;
