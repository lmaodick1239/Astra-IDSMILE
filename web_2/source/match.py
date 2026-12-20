"""Verify that the first, interior and last encoded frames of each shot show the current JS scene."""
import json,subprocess as sp,tempfile,os
from pathlib import Path
import numpy as np
os.chdir(Path(__file__).resolve().parents[1])
with tempfile.TemporaryDirectory() as folder:
    file=Path(folder)/'frames.rgba'
    frames=json.loads(sp.check_output(['node','source/review.cjs','reference',str(file)]))
    expected=np.fromfile(file,np.uint8).reshape(-1,180,320,4)[:,:,:,:3]
    choose='+'.join('eq(n\\,'+str(i)+')' for i in frames)
    data=sp.check_output(['ffmpeg','-v','error','-xerror','-i','IDSMILE.mp4','-an','-vf','select='+choose+',scale=320:180:flags=area','-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'])
    found=np.frombuffer(data,np.uint8).reshape(-1,180,320,3)
    assert len(frames)%3==0
    shot_count=len(frames)//3
    assert found.shape==expected.shape
    errors=np.abs(found.astype(np.int16)-expected).mean(axis=(1,2,3))
    print(len(frames),'frames in',shot_count,'shots. Mean absolute RGB error:',round(errors.mean(),3),'worst:',round(errors.max(),3),'at',frames[errors.argmax()]/60)
    print('Outliers:',[(frames[i],round(errors[i],3)) for i in np.where(errors>3)[0]])
    # Restored 2× portrait cels are composited at the movie's 1920px backing
    # before the audit downsample. Encoding and the audit resize add a small
    # amount of edge variance on fine hair and eyelashes.
    assert errors.max()<5
    assert './index.html' in Path('web/entry.html').read_text()
    assert Path('assets/IDS.lrc').read_bytes()==Path('../../IDS.lrc').read_bytes()
