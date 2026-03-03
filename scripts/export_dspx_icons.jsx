#target illustrator

// Sizes to be generated
var exportSizes = [16, 24, 32, 48, 64, 96, 128, 256, 512, 1024];

// Get the script directory
var scriptFolder = new File($.fileName).parent;

// Get the parent directory of the script
var parentFolder = scriptFolder.parent;

// Construct AI file path
var aiFile = new File(parentFolder + "/dspx.ai");

// Check if file exists
if (!aiFile.exists) {
    alert("dspx.ai not found");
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

// Get original artboard dimensions
var artboard = doc.artboards[0];
var artboardRect = artboard.artboardRect;
var artboardWidth = artboardRect[2] - artboardRect[0];
var artboardHeight = artboardRect[3] - artboardRect[1];

// Export each size
for (var i = 0; i < exportSizes.length; i++) {
    var size = exportSizes[i];
    
    // Calculate resolution based on original artboard size
    // Assume the artboard is square, or use the larger dimension
    var originalSize = Math.max(artboardWidth, artboardHeight);
    var scaleFactor = (size / originalSize) * 100;
    
    exportOptions.horizontalScale = scaleFactor;
    exportOptions.verticalScale = scaleFactor;
    
    var outFile = new File(outputFolder.fsName + "/" + size + "x" + size + ".png");
    
    doc.exportFile(outFile, ExportType.PNG24, exportOptions);
}

// Close the document without saving
doc.close(SaveOptions.DONOTSAVECHANGES);

alert("All exports completed!");
