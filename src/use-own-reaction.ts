import * as React from 'react';
import { type MeetingData, type PluginApi } from 'bigbluebutton-html-plugin-sdk';
import { CURRENT_USER_OPTIONS, CURRENT_USER_SUBSCRIPTION } from './graphql/queries';
import { type OwnUserResponse, type UserReaction } from './graphql/types';

const pickLockSettings = (meeting: MeetingData) => ({ lockSettings: meeting.lockSettings });

/**
 * The reaction of the current user, only while the stream may not bring it: with the user list
 * hidden by the lock settings, the server may leave a locked viewer out of the reactions even
 * when the one asking is that same viewer. The server clears it when the reaction expires.
 */
export const useOwnHiddenReaction = (
  pluginApi: PluginApi,
): Omit<UserReaction, 'expiresAt'> | null => {
  const { data } = pluginApi.useCustomSubscription<OwnUserResponse>(
    CURRENT_USER_SUBSCRIPTION,
    CURRENT_USER_OPTIONS,
  ) ?? {};
  const { data: meeting } = pluginApi.useMeetingData(pickLockSettings) ?? {};
  const {
    userId, name, color, isModerator, locked, reactionEmoji,
  } = data?.user_current?.[0] ?? {};
  const isHidden = Boolean(meeting?.lockSettings?.hideUserList && locked && !isModerator);

  return React.useMemo(() => {
    if (!isHidden || !userId || !reactionEmoji || reactionEmoji === 'none') return null;
    return {
      userId, reactionEmoji, createdAt: new Date().toISOString(), user: { name, color },
    };
  }, [isHidden, userId, reactionEmoji, name, color]);
};

export default useOwnHiddenReaction;
