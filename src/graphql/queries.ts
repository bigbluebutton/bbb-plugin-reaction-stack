export const USER_REACTIONS = `
  subscription UserReactions($initialCursor: timestamptz) {
    user_reaction_stream(
      batch_size: 10,
      cursor: { initial_value: { createdAt: $initialCursor } },
    ) {
      createdAt
      expiresAt
      reactionEmoji
      userId
      user {
        name
        color
      }
    }
  }
`;

/*
 * The current user, field for field as the client asks for it:
 * bigbluebutton-html5/imports/ui/core/graphql/queries/currentUserSubscription.ts
 *
 * The client keeps one live subscription per distinct query + variables and shares it with the
 * plugins, so an identical one (Patched_ prefix and empty variables included) reads what the
 * client already receives instead of opening another. If the two differ it still works, with a
 * subscription of its own.
 */
export const CURRENT_USER_SUBSCRIPTION = `
subscription Patched_userCurrentSubscription {
  user_current {
    authToken
    avatar
    webcamBackground
    away
    clientType
    color
    ejectReason
    ejectReasonCode
    ejected
    reactionEmoji
    extId
    guest
    guestStatus
    whiteboardWriteAccess
    inactivityWarningDisplay
    inactivityWarningTimeoutSecs
    isDialIn
    isModerator
    logoutUrl
    currentlyInMeeting
    joinErrorCode
    joinErrorMessage
    joined
    locked
    loggedOut
    mobile
    bot
    name
    nameSortable
    pinned
    presenter
    raiseHand
    requestedPresenter
    registeredAt
    requestedUnmuteByMod
    role
    speechLocale
    captionLocale
    userId
    meeting {
      ended
      endedReasonCode
      endedByUserName
      logoutUrl
    }
    lastBreakoutRoom {
      isUserCurrentlyInRoom
      sequence
      shortName
    }
    breakoutRoomsSummary {
        totalOfBreakoutRooms
        totalOfIsUserCurrentlyInRoom
        totalOfShowInvitation
        totalOfJoinURL
    }
    cameras {
      streamId
    }
    voice {
      joined
      spoke
      listenOnly
      deafened
      listenOnlyInputDevice
    }
    userLockSettings {
      disablePublicChat
    }
    sessionCurrent {
      enforceLayout
    }
    livekitRooms(order_by: { roomName: asc }) {
      roomName
      purpose
      token
    }
  }
}
`;

// Stable, and the same the client uses
export const CURRENT_USER_OPTIONS = { variables: {} };
