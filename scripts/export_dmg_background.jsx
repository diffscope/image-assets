#target photoshop
app.bringToFront();

// Get the script directory
var scriptFolder = new File($.fileName).parent;

// Get the parent directory of the script
var parentFolder = scriptFolder.parent;

// Construct PSD path
var psdFile = new File(parentFolder + "/dmg_background.psd");

// Check if file exists
if (!psdFile.exists) {
    alert("dmg_background.psd not found");
    exit();
}

// Select output directory
var outputFolder = Folder.selectDialog("Please select an output folder");
if (outputFolder == null) {
    alert("No output folder selected, operation canceled.");
    exit();
}

// PNG save options
var pngOptions = new PNGSaveOptions();
pngOptions.compression = 9;
pngOptions.interlaced = false;

// Open the PSD file
var originalDoc = app.open(psdFile);

// Get original dimensions
var originalWidth = originalDoc.width.as("px");
var originalHeight = originalDoc.height.as("px");

// ======================
// Export @2x (original size)
// ======================
var out2x = new File(outputFolder.fsName + "/dmg_background@2x.png");
originalDoc.saveAs(out2x, pngOptions, true, Extension.LOWERCASE);

// ======================
// Export @1x (half size)
// ======================
// Duplicate document for resizing
var doc1x = originalDoc.duplicate();

// Resize to half (maintain aspect ratio)
doc1x.resizeImage(
    UnitValue(originalWidth / 2, "px"),
    UnitValue(originalHeight / 2, "px"),
    null,
    ResampleMethod.BICUBICAUTOMATIC
);

var out1x = new File(outputFolder.fsName + "/dmg_background.png");
doc1x.saveAs(out1x, pngOptions, true, Extension.LOWERCASE);

// Close documents
doc1x.close(SaveOptions.DONOTSAVECHANGES);
originalDoc.close(SaveOptions.DONOTSAVECHANGES);

alert("Export completed!\ndmg_background@2x.png\ndmg_background.png");
