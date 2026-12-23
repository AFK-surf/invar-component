"""Reads an overview of the shot suite: `overview-light.png`, which goes on in `overview-light-2.png` and so on."""
from itertools import count
from pathlib import Path

import cv2 as cv
import numpy as np

ACROSS = 20  # icons in a row, one every 48 points, 20 points from the edge


def cells(path):
    """The square of each icon, in the order of the set, as grey pixels. The last row of all is filled up with empty ones."""
    path, out = Path(path), []
    for page in count(1):
        file = path if page == 1 else path.with_stem(f"{path.stem}-{page}")
        if page > 1 and not file.exists():
            return np.concatenate(out)
        image = cv.imread(str(file), cv.IMREAD_GRAYSCALE)
        if image is None:
            raise FileNotFoundError(file)
        edge, side = image.shape[1]*20//1000, image.shape[1]*48//1000
        rows = (image.shape[0]-2*edge)//side
        image = image[edge:edge+rows*side, edge:edge+ACROSS*side]
        out.append(image.reshape(rows, side, ACROSS, side).swapaxes(1, 2).reshape(-1, side, side))
