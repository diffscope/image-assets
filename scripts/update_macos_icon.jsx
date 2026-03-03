#target illustrator

// Get the script directory
var scriptFolder = new File($.fileName).parent;

// Get the parent directory of the script
var parentFolder = scriptFolder.parent;

// Construct AI file path
var aiFile = new File(parentFolder + "/logo_macos.ai");

// Check if file exists
if (!aiFile.exists) {
    alert("logo_macos.ai not found");
    exit();
}

// Select output directory
var selectedFolder = Folder.selectDialog("Please select an output icon bundle");
if (selectedFolder == null) {
    alert("No output folder selected, operation canceled.");
    exit();
}

// Construct Assets directory path within selected folder
var outputFolder = new Folder(selectedFolder.fsName + "/Assets");

// Create Assets directory if it doesn't exist
if (!outputFolder.exists) {
    outputFolder.create();
}

// Open the AI file
var doc = app.open(aiFile);

// SVG export options
var exportOptions = new ExportOptionsSVG();
exportOptions.cssProperties = SVGCSSPropertyLocation.STYLEATTRIBUTES;
exportOptions.coordinatePrecision = 4;

// Get all artboards
var artboards = doc.artboards;
var exportCount = 0;

// Export each artboard
for (var i = 0; i < artboards.length; i++) {
    var artboard = artboards[i];
    var artboardName = artboard.name;
    
    // Set active artboard
    doc.artboards.setActiveArtboardIndex(i);
    
    // Construct output file name
    var outFile = new File(outputFolder.fsName + "/logo_macos_" + artboardName + ".svg");
    
    // Export to SVG
    doc.exportFile(outFile, ExportType.SVG, exportOptions);
    exportCount++;
}

// Close the document without saving
doc.close(SaveOptions.DONOTSAVECHANGES);

alert("Export completed! " + exportCount + " artboard(s) exported.");
