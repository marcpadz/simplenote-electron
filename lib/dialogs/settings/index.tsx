import React, { FunctionComponent } from 'react';
import { connect } from 'react-redux';

import Dialog from 'dialog';
import TabPanels from 'components/tab-panels';

import AccountPanel from './panels/account';
import DisplayPanel from './panels/display';
import ToolsPanel from './panels/tools';
import ApiSettings from 'settings/api-settings';
import McpSettings from 'settings/mcp-settings';

import { closeDialog } from 'state/ui/actions';

const settingTabs = ['account', 'display', 'tools', 'ai chat'];

type DispatchProps = {
  closeDialog: () => any;
};

type Props = DispatchProps;

export const SettingsDialog: FunctionComponent<Props> = ({ closeDialog }) => (
  <Dialog className="settings" title="Settings" onDone={closeDialog}>
    <TabPanels tabNames={settingTabs}>
      <AccountPanel />
      <DisplayPanel />
      <ToolsPanel />
      <div>
        <ApiSettings />
        <McpSettings />
      </div>
    </TabPanels>
  </Dialog>
);

export default connect(null, { closeDialog })(SettingsDialog);
