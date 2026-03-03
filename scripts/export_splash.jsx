#target illustrator

// Get the script directory
var scriptFolder = new File($.fileName).parent;

// Get the parent directory of the script
var parentFolder = scriptFolder.parent;

// Construct AI file path
var aiFile = new File(parentFolder + "/splash.ai");

// Check if file exists
if (!aiFile.exists) {
    alert("splash.ai not found");
    exit();
}

// Select output directory
var outputFolder = Folder.selectDialog("Please select an output folder");
if (outputFolder == null) {
    alert("No output folder selected, operation canceled.");
    exit();
}

// Open the AI file
var doc = app.open(aiFile);

// PNG export options
var exportOptions = new ExportOptionsPNG24();
exportOptions.antiAliasing = true;
exportOptions.transparency = true;
exportOptions.artBoardClipping = true;

// No scaling needed - use 100% scale
exportOptions.horizontalScale = 100;
exportOptions.verticalScale = 100;

// Export to splash.png
var outFile = new File(outputFolder.fsName + "/splash.png");
doc.exportFile(outFile, ExportType.PNG24, exportOptions);

// Close the document without saving
doc.close(SaveOptions.DONOTSAVECHANGES);

alert("Export completed!");
