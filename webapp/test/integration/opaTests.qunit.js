/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["dev2/invoice2/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
