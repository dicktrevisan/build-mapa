import{a as W}from"./chunk-QIBTODPK.js";import{a as sn,b as cn}from"./chunk-7QEKBLGG.js";import{a as Oe}from"./chunk-FTQ3INLQ.js";import{b as Ge,e as Ze,g as We,i as Ke,j as nn,k as tn,l as on,m as ln,n as rn,p as an,r as dn}from"./chunk-PF3GJ3EK.js";import{b as Xe}from"./chunk-NFFASLZM.js";import{c as Z,i as je}from"./chunk-3D4TIO7M.js";import{a as Ne,e as Le,f as Re,g as Fe,h as Pe,j as Ae,n as Ye,o as Je,x as en}from"./chunk-WW5BCG72.js";import{a as Ie}from"./chunk-JJX7YHHO.js";import"./chunk-ZYYFPLEQ.js";import{a as Me}from"./chunk-ZZWXFAGF.js";import{d as Ee,e as Se,h as Te}from"./chunk-TNUL4ZGW.js";import{c as Ce}from"./chunk-XRTM73U2.js";import{$ as He,S as ze,U as Ve,aa as B,ba as Qe,ja as Ue,ka as $e,r as P}from"./chunk-32JMCIR6.js";import{E as Be,G as De,H as A}from"./chunk-TV5HB4CP.js";import"./chunk-RHFXD4JP.js";import{Ab as ce,Cb as L,Da as t,Db as R,F as Y,G as J,H as K,Ia as oe,J as X,Jb as pe,Jc as ve,Kb as qe,Kc as ke,L as f,Lb as S,Lc as we,Mb as s,Mc as ge,Nb as v,Ob as y,Pb as F,Pc as xe,Q as w,Qc as ye,R as g,Ra as I,Sa as le,Va as ie,Vb as me,Wa as re,Wb as be,Wc as _e,X as h,Xa as E,Xb as ue,aa as H,ca as ee,dc as _,eb as b,fa as ne,fb as u,fc as $,gc as fe,hc as G,ib as Q,ic as he,jb as U,kb as d,lb as l,lc as T,mb as i,nb as p,tb as ae,ub as N,v as V,wb as x,xb as q,yb as de,za as te,zb as se}from"./chunk-7OIDTY64.js";import{a as O}from"./chunk-DAQOROHW.js";var pn=`
    /*!
* Quill Editor v1.3.3
* https://quilljs.com/
* Copyright (c) 2014, Jason Chen
* Copyright (c) 2013, salesforce.com
*/
    .ql-container {
        box-sizing: border-box;
        font-family: Helvetica, Arial, sans-serif;
        font-size: 13px;
        height: 100%;
        margin: 0;
        position: relative;
    }
    .ql-container.ql-disabled .ql-tooltip {
        visibility: hidden;
    }
    .ql-container.ql-disabled .ql-editor ul[data-checked] > li::before {
        pointer-events: none;
    }
    .ql-clipboard {
        inset-inline-start: -100000px;
        height: 1px;
        overflow-y: hidden;
        position: absolute;
        top: 50%;
    }
    .ql-clipboard p {
        margin: 0;
        padding: 0;
    }
    .ql-editor {
        box-sizing: border-box;
        line-height: 1.42;
        height: 100%;
        outline: none;
        overflow-y: auto;
        padding: 12px 15px;
        tab-size: 4;
        -moz-tab-size: 4;
        text-align: left;
        white-space: pre-wrap;
        word-wrap: break-word;
    }
    .ql-editor > * {
        cursor: text;
    }
    .ql-editor p,
    .ql-editor ol,
    .ql-editor ul,
    .ql-editor pre,
    .ql-editor blockquote,
    .ql-editor h1,
    .ql-editor h2,
    .ql-editor h3,
    .ql-editor h4,
    .ql-editor h5,
    .ql-editor h6 {
        margin: 0;
        padding: 0;
        counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol,
    .ql-editor ul {
        padding-inline-start: 1.5rem;
    }
    .ql-editor ol > li,
    .ql-editor ul > li {
        list-style-type: none;
    }
    .ql-editor ul > li::before {
        content: '\\2022';
    }
    .ql-editor ul[data-checked='true'],
    .ql-editor ul[data-checked='false'] {
        pointer-events: none;
    }
    .ql-editor ul[data-checked='true'] > li *,
    .ql-editor ul[data-checked='false'] > li * {
        pointer-events: all;
    }
    .ql-editor ul[data-checked='true'] > li::before,
    .ql-editor ul[data-checked='false'] > li::before {
        color: #777;
        cursor: pointer;
        pointer-events: all;
    }
    .ql-editor ul[data-checked='true'] > li::before {
        content: '\\2611';
    }
    .ql-editor ul[data-checked='false'] > li::before {
        content: '\\2610';
    }
    .ql-editor li::before {
        display: inline-block;
        white-space: nowrap;
        width: 1.2rem;
    }
    .ql-editor li:not(.ql-direction-rtl)::before {
        margin-inline-start: -1.5rem;
        margin-inline-end: 0.3rem;
        text-align: right;
    }
    .ql-editor li.ql-direction-rtl::before {
        margin-inline-start: 0.3rem;
        margin-inline-end: -1.5rem;
    }
    .ql-editor ol li:not(.ql-direction-rtl),
    .ql-editor ul li:not(.ql-direction-rtl) {
        padding-inline-start: 1.5rem;
    }
    .ql-editor ol li.ql-direction-rtl,
    .ql-editor ul li.ql-direction-rtl {
        padding-inline-end: 1.5rem;
    }
    .ql-editor ol li {
        counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
        counter-increment: list-0;
    }
    .ql-editor ol li:before {
        content: counter(list-0, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-1 {
        counter-increment: list-1;
    }
    .ql-editor ol li.ql-indent-1:before {
        content: counter(list-1, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-1 {
        counter-reset: list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-2 {
        counter-increment: list-2;
    }
    .ql-editor ol li.ql-indent-2:before {
        content: counter(list-2, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-2 {
        counter-reset: list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-3 {
        counter-increment: list-3;
    }
    .ql-editor ol li.ql-indent-3:before {
        content: counter(list-3, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-3 {
        counter-reset: list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-4 {
        counter-increment: list-4;
    }
    .ql-editor ol li.ql-indent-4:before {
        content: counter(list-4, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-4 {
        counter-reset: list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-5 {
        counter-increment: list-5;
    }
    .ql-editor ol li.ql-indent-5:before {
        content: counter(list-5, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-5 {
        counter-reset: list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-6 {
        counter-increment: list-6;
    }
    .ql-editor ol li.ql-indent-6:before {
        content: counter(list-6, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-6 {
        counter-reset: list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-7 {
        counter-increment: list-7;
    }
    .ql-editor ol li.ql-indent-7:before {
        content: counter(list-7, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-7 {
        counter-reset: list-8 list-9;
    }
    .ql-editor ol li.ql-indent-8 {
        counter-increment: list-8;
    }
    .ql-editor ol li.ql-indent-8:before {
        content: counter(list-8, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-8 {
        counter-reset: list-9;
    }
    .ql-editor ol li.ql-indent-9 {
        counter-increment: list-9;
    }
    .ql-editor ol li.ql-indent-9:before {
        content: counter(list-9, decimal) '. ';
    }
    .ql-editor .ql-video {
        display: block;
        max-width: 100%;
    }
    .ql-editor .ql-video.ql-align-center {
        margin: 0 auto;
    }
    .ql-editor .ql-video.ql-align-right {
        margin: 0 0 0 auto;
    }
    .ql-editor .ql-bg-black {
        background: #000;
    }
    .ql-editor .ql-bg-red {
        background: #e60000;
    }
    .ql-editor .ql-bg-orange {
        background: #f90;
    }
    .ql-editor .ql-bg-yellow {
        background: #ff0;
    }
    .ql-editor .ql-bg-green {
        background: #008a00;
    }
    .ql-editor .ql-bg-blue {
        background: #06c;
    }
    .ql-editor .ql-bg-purple {
        background: #93f;
    }
    .ql-editor .ql-color-white {
        color: #fff;
    }
    .ql-editor .ql-color-red {
        color: #e60000;
    }
    .ql-editor .ql-color-orange {
        color: #f90;
    }
    .ql-editor .ql-color-yellow {
        color: #ff0;
    }
    .ql-editor .ql-color-green {
        color: #008a00;
    }
    .ql-editor .ql-color-blue {
        color: #06c;
    }
    .ql-editor .ql-color-purple {
        color: #93f;
    }
    .ql-editor .ql-font-serif {
        font-family:
            Georgia,
            Times New Roman,
            serif;
    }
    .ql-editor .ql-font-monospace {
        font-family:
            Monaco,
            Courier New,
            monospace;
    }
    .ql-editor .ql-size-small {
        font-size: 0.75rem;
    }
    .ql-editor .ql-size-large {
        font-size: 1.5rem;
    }
    .ql-editor .ql-size-huge {
        font-size: 2.5rem;
    }
    .ql-editor .ql-direction-rtl {
        direction: rtl;
        text-align: inherit;
    }
    .ql-editor .ql-align-center {
        text-align: center;
    }
    .ql-editor .ql-align-justify {
        text-align: justify;
    }
    .ql-editor .ql-align-right {
        text-align: right;
    }
    .ql-editor.ql-blank::before {
        color: dt('form.field.placeholder.color');
        content: attr(data-placeholder);
        font-style: italic;
        inset-inline-start: 15px;
        pointer-events: none;
        position: absolute;
        inset-inline-end: 15px;
    }
    .ql-snow.ql-toolbar:after,
    .ql-snow .ql-toolbar:after {
        clear: both;
        content: '';
        display: table;
    }
    .ql-snow.ql-toolbar button,
    .ql-snow .ql-toolbar button {
        background: none;
        border: none;
        cursor: pointer;
        display: inline-block;
        float: left;
        height: 24px;
        padding-block: 3px;
        padding-inline: 5px;
        width: 28px;
    }
    .ql-snow.ql-toolbar button svg,
    .ql-snow .ql-toolbar button svg {
        float: left;
        height: 100%;
    }
    .ql-snow.ql-toolbar button:active:hover,
    .ql-snow .ql-toolbar button:active:hover {
        outline: none;
    }
    .ql-snow.ql-toolbar input.ql-image[type='file'],
    .ql-snow .ql-toolbar input.ql-image[type='file'] {
        display: none;
    }
    .ql-snow.ql-toolbar button:hover,
    .ql-snow .ql-toolbar button:hover,
    .ql-snow.ql-toolbar button:focus,
    .ql-snow .ql-toolbar button:focus,
    .ql-snow.ql-toolbar button.ql-active,
    .ql-snow .ql-toolbar button.ql-active,
    .ql-snow.ql-toolbar .ql-picker-label:hover,
    .ql-snow .ql-toolbar .ql-picker-label:hover,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active,
    .ql-snow.ql-toolbar .ql-picker-item:hover,
    .ql-snow .ql-toolbar .ql-picker-item:hover,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected {
        color: #06c;
    }
    .ql-snow.ql-toolbar button:hover .ql-fill,
    .ql-snow .ql-toolbar button:hover .ql-fill,
    .ql-snow.ql-toolbar button:focus .ql-fill,
    .ql-snow .ql-toolbar button:focus .ql-fill,
    .ql-snow.ql-toolbar button.ql-active .ql-fill,
    .ql-snow .ql-toolbar button.ql-active .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-fill,
    .ql-snow.ql-toolbar button:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar button:focus .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button:focus .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button.ql-active .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill {
        fill: #06c;
    }
    .ql-snow.ql-toolbar button:hover .ql-stroke,
    .ql-snow .ql-toolbar button:hover .ql-stroke,
    .ql-snow.ql-toolbar button:focus .ql-stroke,
    .ql-snow .ql-toolbar button:focus .ql-stroke,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke,
    .ql-snow .ql-toolbar button.ql-active .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
    .ql-snow.ql-toolbar button:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar button:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar button:focus .ql-stroke-miter,
    .ql-snow .ql-toolbar button:focus .ql-stroke-miter,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter {
        stroke: #06c;
    }
    @media (pointer: coarse) {
        .ql-snow.ql-toolbar button:hover:not(.ql-active),
        .ql-snow .ql-toolbar button:hover:not(.ql-active) {
            color: #444;
        }
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-fill,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-fill,
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill {
            fill: #444;
        }
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke,
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter {
            stroke: #444;
        }
    }
    .ql-snow {
        box-sizing: border-box;
    }
    .ql-snow * {
        box-sizing: border-box;
    }
    .ql-snow .ql-hidden {
        display: none;
    }
    .ql-snow .ql-out-bottom,
    .ql-snow .ql-out-top {
        visibility: hidden;
    }
    .ql-snow .ql-tooltip {
        position: absolute;
        transform: translateY(10px);
    }
    .ql-snow .ql-tooltip a {
        cursor: pointer;
        text-decoration: none;
    }
    .ql-snow .ql-tooltip.ql-flip {
        transform: translateY(-10px);
    }
    .ql-snow .ql-formats {
        display: inline-block;
        vertical-align: middle;
    }
    .ql-snow .ql-formats:after {
        clear: both;
        content: '';
        display: table;
    }
    .ql-snow .ql-stroke {
        fill: none;
        stroke: #444;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: 2;
    }
    .ql-snow .ql-stroke-miter {
        fill: none;
        stroke: #444;
        stroke-miterlimit: 10;
        stroke-width: 2;
    }
    .ql-snow .ql-fill,
    .ql-snow .ql-stroke.ql-fill {
        fill: #444;
    }
    .ql-snow .ql-empty {
        fill: none;
    }
    .ql-snow .ql-even {
        fill-rule: evenodd;
    }
    .ql-snow .ql-thin,
    .ql-snow .ql-stroke.ql-thin {
        stroke-width: 1;
    }
    .ql-snow .ql-transparent {
        opacity: 0.4;
    }
    .ql-snow .ql-direction svg:last-child {
        display: none;
    }
    .ql-snow .ql-direction.ql-active svg:last-child {
        display: inline;
    }
    .ql-snow .ql-direction.ql-active svg:first-child {
        display: none;
    }
    .ql-snow .ql-editor h1 {
        font-size: 2rem;
    }
    .ql-snow .ql-editor h2 {
        font-size: 1.5rem;
    }
    .ql-snow .ql-editor h3 {
        font-size: 1.17rem;
    }
    .ql-snow .ql-editor h4 {
        font-size: 1rem;
    }
    .ql-snow .ql-editor h5 {
        font-size: 0.83rem;
    }
    .ql-snow .ql-editor h6 {
        font-size: 0.67rem;
    }
    .ql-snow .ql-editor a {
        text-decoration: underline;
    }
    .ql-snow .ql-editor blockquote {
        border-inline-start: 4px solid #ccc;
        margin-block-end: 5px;
        margin-block-start: 5px;
        padding-inline-start: 16px;
    }
    .ql-snow .ql-editor code,
    .ql-snow .ql-editor pre {
        background: #f0f0f0;
        border-radius: 3px;
    }
    .ql-snow .ql-editor pre {
        white-space: pre-wrap;
        margin-block-end: 5px;
        margin-block-start: 5px;
        padding: 5px 10px;
    }
    .ql-snow .ql-editor code {
        font-size: 85%;
        padding: 2px 4px;
    }
    .ql-snow .ql-editor pre.ql-syntax {
        background: #23241f;
        color: #f8f8f2;
        overflow: visible;
    }
    .ql-snow .ql-editor img {
        max-width: 100%;
    }
    .ql-snow .ql-picker {
        color: #444;
        display: inline-block;
        float: left;
        inset-inline-start: 0;
        font-size: 14px;
        font-weight: 500;
        height: 24px;
        position: relative;
        vertical-align: middle;
    }
    .ql-snow .ql-picker-label {
        cursor: pointer;
        display: inline-block;
        height: 100%;
        padding-inline-start: 8px;
        padding-inline-end: 2px;
        position: relative;
        width: 100%;
    }
    .ql-snow .ql-picker-label::before {
        display: inline-block;
        line-height: 22px;
    }
    .ql-snow .ql-picker-options {
        background: #fff;
        display: none;
        min-width: 100%;
        padding: 4px 8px;
        position: absolute;
        white-space: nowrap;
    }
    .ql-snow .ql-picker-options .ql-picker-item {
        cursor: pointer;
        display: block;
        padding-block-end: 5px;
        padding-block-start: 5px;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label {
        color: #ccc;
        z-index: 2;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
        fill: #ccc;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
        stroke: #ccc;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-options {
        display: block;
        margin-block-start: -1px;
        top: 100%;
        z-index: 1;
    }
    .ql-snow .ql-color-picker,
    .ql-snow .ql-icon-picker {
        width: 28px;
    }
    .ql-snow .ql-color-picker .ql-picker-label,
    .ql-snow .ql-icon-picker .ql-picker-label {
        padding: 2px 4px;
    }
    .ql-snow .ql-color-picker .ql-picker-label svg,
    .ql-snow .ql-icon-picker .ql-picker-label svg {
        inset-inline-end: 4px;
    }
    .ql-snow .ql-icon-picker .ql-picker-options {
        padding: 4px 0;
    }
    .ql-snow .ql-icon-picker .ql-picker-item {
        height: 24px;
        width: 24px;
        padding: 2px 4px;
    }
    .ql-snow .ql-color-picker .ql-picker-options {
        padding: 3px 5px;
        width: 152px;
    }
    .ql-snow .ql-color-picker .ql-picker-item {
        border: 1px solid transparent;
        float: left;
        height: 16px;
        margin: 2px;
        padding: 0;
        width: 16px;
    }
    .ql-snow .ql-picker:not(.ql-color-picker):not(.ql-icon-picker) svg {
        position: absolute;
        margin-block-start: -9px;
        inset-inline-end: 0;
        top: 50%;
        width: 18px;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-label]:not([data-label=''])::before {
        content: attr(data-label);
    }
    .ql-snow .ql-picker.ql-header {
        width: 98px;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item::before {
        content: 'Normal';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='1']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
        content: 'Heading 1';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='2']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
        content: 'Heading 2';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='3']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
        content: 'Heading 3';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='4']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
        content: 'Heading 4';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='5']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
        content: 'Heading 5';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='6']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
        content: 'Heading 6';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
        font-size: 2rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
        font-size: 1.5rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
        font-size: 1.17rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
        font-size: 1rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
        font-size: 0.83rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
        font-size: 0.67rem;
    }
    .ql-snow .ql-picker.ql-font {
        width: 108px;
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item::before {
        content: 'Sans Serif';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-value='serif']::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
        content: 'Serif';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-value='monospace']::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
        content: 'Monospace';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
        font-family:
            Georgia,
            Times New Roman,
            serif;
    }
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
        font-family:
            Monaco,
            Courier New,
            monospace;
    }
    .ql-snow .ql-picker.ql-size {
        width: 98px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item::before {
        content: 'Normal';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='small']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
        content: 'Small';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='large']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
        content: 'Large';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='huge']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
        content: 'Huge';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
        font-size: 10px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
        font-size: 18px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
        font-size: 32px;
    }
    .ql-snow .ql-color-picker.ql-background .ql-picker-item {
        background: #fff;
    }
    .ql-snow .ql-color-picker.ql-color .ql-picker-item {
        background: #000;
    }
    .ql-toolbar.ql-snow {
        border: 1px solid #ccc;
        box-sizing: border-box;
        font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
        padding: 8px;
    }
    .ql-toolbar.ql-snow .ql-formats {
        margin-inline-end: 15px;
    }
    .ql-toolbar.ql-snow .ql-picker-label {
        border: 1px solid transparent;
    }
    .ql-toolbar.ql-snow .ql-picker-options {
        border: 1px solid transparent;
        box-shadow: rgba(0, 0, 0, 0.2) 0 2px 8px;
    }
    .ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
        border-color: #ccc;
    }
    .ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
        border-color: #ccc;
    }
    .ql-toolbar.ql-snow .ql-color-picker .ql-picker-item.ql-selected,
    .ql-toolbar.ql-snow .ql-color-picker .ql-picker-item:hover {
        border-color: #000;
    }
    .ql-toolbar.ql-snow + .ql-container.ql-snow {
        border-block-start: 0;
    }
    .ql-snow .ql-tooltip {
        background: #fff;
        border: 1px solid #ccc;
        box-shadow: 0 0 5px #ddd;
        color: #444;
        padding: 5px 12px;
        white-space: nowrap;
    }
    .ql-snow .ql-tooltip::before {
        content: 'Visit URL:';
        line-height: 26px;
        margin-inline-end: 8px;
    }
    .ql-snow .ql-tooltip input[type='text'] {
        display: none;
        border: 1px solid #ccc;
        font-size: 13px;
        height: 26px;
        margin: 0;
        padding: 3px 5px;
        width: 170px;
    }
    .ql-snow .ql-tooltip a.ql-preview {
        display: inline-block;
        max-width: 200px;
        overflow-x: hidden;
        text-overflow: ellipsis;
        vertical-align: top;
    }
    .ql-snow .ql-tooltip a.ql-action::after {
        border-inline-end: 1px solid #ccc;
        content: 'Edit';
        margin-inline-start: 16px;
        padding-inline-end: 8px;
    }
    .ql-snow .ql-tooltip a.ql-remove::before {
        content: 'Remove';
        margin-inline-start: 8px;
    }
    .ql-snow .ql-tooltip a {
        line-height: 26px;
    }
    .ql-snow .ql-tooltip.ql-editing a.ql-preview,
    .ql-snow .ql-tooltip.ql-editing a.ql-remove {
        display: none;
    }
    .ql-snow .ql-tooltip.ql-editing input[type='text'] {
        display: inline-block;
    }
    .ql-snow .ql-tooltip.ql-editing a.ql-action::after {
        border-inline-end: 0;
        content: 'Save';
        padding-inline-end: 0;
    }
    .ql-snow .ql-tooltip[data-mode='link']::before {
        content: 'Enter link:';
    }
    .ql-snow .ql-tooltip[data-mode='formula']::before {
        content: 'Enter formula:';
    }
    .ql-snow .ql-tooltip[data-mode='video']::before {
        content: 'Enter video:';
    }
    .ql-snow a {
        color: #06c;
    }
    .ql-container.ql-snow {
        border: 1px solid #ccc;
    }

    .p-editor {
        display: block;
    }

    .p-editor .p-editor-toolbar {
        background: dt('editor.toolbar.background');
        border-start-end-radius: dt('editor.toolbar.border.radius');
        border-start-start-radius: dt('editor.toolbar.border.radius');
    }

    .p-editor .p-editor-toolbar.ql-snow {
        border: 1px solid dt('editor.toolbar.border.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-stroke {
        stroke: dt('editor.toolbar.item.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-fill {
        fill: dt('editor.toolbar.item.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label {
        border: 0 none;
        color: dt('editor.toolbar.item.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover {
        color: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover .ql-stroke {
        stroke: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover .ql-fill {
        fill: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
        color: dt('editor.toolbar.item.active.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
        stroke: dt('editor.toolbar.item.active.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
        fill: dt('editor.toolbar.item.active.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
        background: dt('editor.overlay.background');
        border: 1px solid dt('editor.overlay.border.color');
        box-shadow: dt('editor.overlay.shadow');
        border-radius: dt('editor.overlay.border.radius');
        padding: dt('editor.overlay.padding');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options .ql-picker-item {
        color: dt('editor.overlay.option.color');
        border-radius: dt('editor.overlay.option.border.radius');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options .ql-picker-item:hover {
        background: dt('editor.overlay.option.focus.background');
        color: dt('editor.overlay.option.focus.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded:not(.ql-color-picker, .ql-icon-picker) .ql-picker-item {
        padding: dt('editor.overlay.option.padding');
    }

    .p-editor .p-editor-content {
        border-end-end-radius: dt('editor.content.border.radius');
        border-end-start-radius: dt('editor.content.border.radius');
    }

    .p-editor .p-editor-content.ql-snow {
        border: 1px solid dt('editor.content.border.color');
    }

    .p-editor .p-editor-content .ql-editor {
        background: dt('editor.content.background');
        color: dt('editor.content.color');
        border-end-end-radius: dt('editor.content.border.radius');
        border-end-start-radius: dt('editor.content.border.radius');
    }

    .p-editor .ql-snow.ql-toolbar button:hover,
    .p-editor .ql-snow.ql-toolbar button:focus {
        color: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .ql-snow.ql-toolbar button:hover .ql-stroke,
    .p-editor .ql-snow.ql-toolbar button:focus .ql-stroke {
        stroke: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .ql-snow.ql-toolbar button:hover .ql-fill,
    .p-editor .ql-snow.ql-toolbar button:focus .ql-fill {
        fill: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .ql-snow.ql-toolbar button.ql-active,
    .p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active,
    .p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected {
        color: dt('editor.toolbar.item.active.color');
    }

    .p-editor .ql-snow.ql-toolbar button.ql-active .ql-stroke,
    .p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke {
        stroke: dt('editor.toolbar.item.active.color');
    }

    .p-editor .ql-snow.ql-toolbar button.ql-active .ql-fill,
    .p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill {
        fill: dt('editor.toolbar.item.active.color');
    }

    .p-editor .ql-snow.ql-toolbar button.ql-active .ql-picker-label,
    .p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-picker-label,
    .p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-picker-label {
        color: dt('editor.toolbar.item.active.color');
    }
`;var kn=["header"],wn=[[["p-header"]]],gn=["p-header"];function xn(n,r){n&1&&ae(0)}function yn(n,r){if(n&1&&(l(0,"div",2),se(1),E(2,xn,1,0,"ng-container",3),i()),n&2){let e=q();S(e.cx("toolbar")),d("pBind",e.ptm("toolbar")),t(2),d("ngTemplateOutlet",e.headerTemplate||e._headerTemplate)}}function _n(n,r){if(n&1&&(l(0,"div",2)(1,"span",4)(2,"select",5)(3,"option",6),s(4,"Heading"),i(),l(5,"option",7),s(6,"Subheading"),i(),l(7,"option",8),s(8,"Normal"),i()(),l(9,"select",9)(10,"option",8),s(11,"Sans Serif"),i(),l(12,"option",10),s(13,"Serif"),i(),l(14,"option",11),s(15,"Monospace"),i()()(),l(16,"span",4),p(17,"button",12)(18,"button",13)(19,"button",14),i(),l(20,"span",4),p(21,"select",15)(22,"select",16),i(),l(23,"span",4),p(24,"button",17)(25,"button",18),l(26,"select",19),p(27,"option",8),l(28,"option",20),s(29,"center"),i(),l(30,"option",21),s(31,"right"),i(),l(32,"option",22),s(33,"justify"),i()()(),l(34,"span",4),p(35,"button",23)(36,"button",24)(37,"button",25),i(),l(38,"span",4),p(39,"button",26),i()()),n&2){let e=q();S(e.cx("toolbar")),d("pBind",e.ptm("toolbar")),t(),d("pBind",e.ptm("formats")),t(),d("pBind",e.ptm("header")),t(),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("select")),t(),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("formats")),t(),d("pBind",e.ptm("bold")),t(),d("pBind",e.ptm("italic")),t(),d("pBind",e.ptm("underline")),t(),d("pBind",e.ptm("formats")),t(),d("pBind",e.ptm("color")),t(),d("pBind",e.ptm("background")),t(),d("pBind",e.ptm("formats")),t(),d("pBind",e.ptm("list")),t(),d("pBind",e.ptm("list")),t(),d("pBind",e.ptm("select")),t(),d("pBind",e.ptm("option")),t(),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("option")),t(2),d("pBind",e.ptm("formats")),t(),d("pBind",e.ptm("link")),t(),d("pBind",e.ptm("image")),t(),d("pBind",e.ptm("codeBlock")),t(),d("pBind",e.ptm("formats")),t(),d("pBind",e.ptm("clean"))}}var Cn={root:({instance:n})=>["p-editor",{"p-invalid":n.invalid()}],toolbar:"p-editor-toolbar",content:"p-editor-content"},qn=(()=>{class n extends ze{name="editor";style=pn;classes=Cn;static \u0275fac=(()=>{let e;return function(a){return(e||(e=ne(n)))(a||n)}})();static \u0275prov=J({token:n,factory:n.\u0275fac})}return n})();var mn=new X("EDITOR_INSTANCE"),En={provide:Ne,useExisting:Y(()=>j),multi:!0},j=(()=>{class n extends Ge{componentName="Editor";$pcEditor=f(mn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=f(B,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}style;styleClass;placeholder;formats;modules;bounds;scrollingContainer;debug;get readonly(){return this._readonly}set readonly(e){this._readonly=e,this.quill&&(this._readonly?this.quill.disable():this.quill.enable())}onEditorInit=new h;onTextChange=new h;onSelectionChange=new h;onEditorChange=new h;onFocus=new h;onBlur=new h;toolbar;value;delayedCommand=null;_readonly=!1;quill;dynamicQuill;headerTemplate;templates;_headerTemplate;get isAttachedQuillEditorToDOM(){return this.quillElements?.editorElement?.isConnected}quillElements;focusListener=null;blurListener=null;_componentStyle=f(qn);constructor(){super(),oe(()=>{this.initQuillElements(),this.initQuillEditor()})}onAfterContentInit(){this.templates.forEach(e=>{e.getType()==="header"&&(this.headerTemplate=e.template)})}writeControlValue(e){if(this.value=e,this.quill)if(e){let o=()=>{this.quill.setContents(this.quill.clipboard.convert(this.dynamicQuill.version.startsWith("2")?{html:this.value}:this.value))};this.isAttachedQuillEditorToDOM?o():this.delayedCommand=o}else{let o=()=>{this.quill.setText("")};this.isAttachedQuillEditorToDOM?o():this.delayedCommand=o}}getQuill(){return this.quill}initQuillEditor(){_e(this.platformId)||(this.dynamicQuill?this.createQuillEditor():import("./chunk-PHUZFFHU.js").then(e=>{this.dynamicQuill=e.default,this.createQuillEditor()}).catch(e=>console.error(e.message)))}createQuillEditor(){this.initQuillElements();let{toolbarElement:e,editorElement:o}=this.quillElements,a={toolbar:e},c=this.modules?O(O({},a),this.modules):a;this.quill=new this.dynamicQuill(o,{modules:c,placeholder:this.placeholder,readOnly:this.readonly,theme:"snow",formats:this.formats,bounds:this.bounds,debug:this.debug,scrollingContainer:this.scrollingContainer});let m=this.dynamicQuill.version.startsWith("2");this.value&&this.quill.setContents(this.quill.clipboard.convert(m?{html:this.value}:this.value)),this.quill.on("text-change",(C,D,z)=>{if(z==="user"){let M=m?this.quill.getSemanticHTML():P(o,".ql-editor")?.innerHTML,hn=this.quill.getText().trim();M==="<p><br></p>"&&(M=null),this.onTextChange.emit({htmlValue:M,textValue:hn,delta:C,source:z}),this.onModelChange(M),this.onModelTouched()}}),this.quill.on("selection-change",(C,D,z)=>{this.onSelectionChange.emit({range:C,oldRange:D,source:z})}),this.quill.on("editor-change",(C,...D)=>{this.onEditorChange.emit({eventName:C,args:D})});let k=this.quill.root;this.focusListener=()=>{this.onFocus.emit({source:"user"})},this.blurListener=()=>{this.onBlur.emit({source:"user"})},k.addEventListener("focus",this.focusListener),k.addEventListener("blur",this.blurListener),this.onEditorInit.emit({editor:this.quill})}onDestroy(){if(this.quill&&this.quill.root){let e=this.quill.root;this.focusListener&&(e.removeEventListener("focus",this.focusListener),this.focusListener=null),this.blurListener&&(e.removeEventListener("blur",this.blurListener),this.blurListener=null)}}initQuillElements(){this.quillElements||(this.quillElements={editorElement:P(this.el.nativeElement,'div[data-pc-section="content"]'),toolbarElement:P(this.el.nativeElement,'div[data-pc-section="toolbar"]')})}static \u0275fac=function(o){return new(o||n)};static \u0275cmp=I({type:n,selectors:[["p-editor"]],contentQueries:function(o,a,c){if(o&1&&ce(c,Be,5)(c,kn,4)(c,De,4),o&2){let m;L(m=R())&&(a.toolbar=m.first),L(m=R())&&(a.headerTemplate=m.first),L(m=R())&&(a.templates=m)}},hostVars:2,hostBindings:function(o,a){o&2&&S(a.cn(a.cx("root"),a.styleClass))},inputs:{style:"style",styleClass:"styleClass",placeholder:"placeholder",formats:"formats",modules:"modules",bounds:"bounds",scrollingContainer:"scrollingContainer",debug:"debug",readonly:"readonly"},outputs:{onEditorInit:"onInit",onTextChange:"onTextChange",onSelectionChange:"onSelectionChange",onEditorChange:"onEditorChange",onFocus:"onFocus",onBlur:"onBlur"},features:[me([En,qn,{provide:mn,useExisting:n},{provide:Ve,useExisting:n}]),ie([B]),re],ngContentSelectors:gn,decls:3,vars:6,consts:[[3,"class","pBind",4,"ngIf"],[3,"ngStyle","pBind"],[3,"pBind"],[4,"ngTemplateOutlet"],[1,"ql-formats",3,"pBind"],[1,"ql-header",3,"pBind"],["value","1",3,"pBind"],["value","2",3,"pBind"],["selected","",3,"pBind"],[1,"ql-font",3,"pBind"],["value","serif",3,"pBind"],["value","monospace",3,"pBind"],["aria-label","Bold","type","button",1,"ql-bold",3,"pBind"],["aria-label","Italic","type","button",1,"ql-italic",3,"pBind"],["aria-label","Underline","type","button",1,"ql-underline",3,"pBind"],[1,"ql-color",3,"pBind"],[1,"ql-background",3,"pBind"],["value","ordered","aria-label","Ordered List","type","button",1,"ql-list",3,"pBind"],["value","bullet","aria-label","Unordered List","type","button",1,"ql-list",3,"pBind"],[1,"ql-align",3,"pBind"],["value","center",3,"pBind"],["value","right",3,"pBind"],["value","justify",3,"pBind"],["aria-label","Insert Link","type","button",1,"ql-link",3,"pBind"],["aria-label","Insert Image","type","button",1,"ql-image",3,"pBind"],["aria-label","Insert Code Block","type","button",1,"ql-code-block",3,"pBind"],["aria-label","Remove Styles","type","button",1,"ql-clean",3,"pBind"]],template:function(o,a){o&1&&(de(wn),E(0,yn,3,4,"div",0)(1,_n,40,33,"div",0),p(2,"div",1)),o&2&&(d("ngIf",a.toolbar||a.headerTemplate||a._headerTemplate),t(),d("ngIf",!a.toolbar&&!a.headerTemplate&&!a._headerTemplate),t(),S(a.cx("content")),d("ngStyle",a.style)("pBind",a.ptm("content")))},dependencies:[ye,ve,we,ke,A,Qe,B],encapsulation:2,changeDetection:0})}return n})(),bn=(()=>{class n{static \u0275fac=function(o){return new(o||n)};static \u0275mod=le({type:n});static \u0275inj=K({imports:[j,A,A]})}return n})();var Tn=n=>({plano:n,periodo:"MENSAL"}),Bn=()=>({height:"320px"}),fn=(n,r)=>r.id;function Dn(n,r){if(n&1&&(l(0,"p"),s(1),l(2,"strong"),s(3),_(4,"currency"),i()()),n&2){let e=q(2);t(),F(" ",e.vencidas().aPagar," ",e.vencidas().aPagar===1?"conta a pagar vencida":"contas a pagar vencidas",": "),t(2),v(G(4,3,e.vencidas().valorAPagar,"BRL","symbol","1.2-2"))}}function zn(n,r){if(n&1&&(l(0,"p"),s(1),l(2,"strong"),s(3),_(4,"currency"),i()()),n&2){let e=q(2);t(),F(" ",e.vencidas().aReceber," ",e.vencidas().aReceber===1?"recebimento atrasado":"recebimentos atrasados",": "),t(2),v(G(4,3,e.vencidas().valorAReceber,"BRL","symbol","1.2-2"))}}function Mn(n,r){if(n&1&&(l(0,"a",4),p(1,"i",18),l(2,"div")(3,"p",19),s(4),i(),b(5,Dn,5,8,"p"),b(6,zn,5,8,"p"),l(7,"p",20),s(8,"Abra o Posicionamento e use Pagar nas que j\xE1 foram pagas."),i()()()),n&2){let e,o=q();t(4),y("Contas vencidas em ",(e=o.sharedService.fazenda())==null?null:e.nome),t(),u(o.vencidas().aPagar>0?5:-1),t(),u(o.vencidas().aReceber>0?6:-1)}}function In(n,r){if(n&1&&(l(0,"a",24),s(1,"Renovar"),i()),n&2){let e=q().$implicit;d("queryParams",ue(1,Tn,e.plano))}}function Nn(n,r){if(n&1&&(l(0,"span",25),s(1),i()),n&2){let e=q().$implicit;t(),y("Fale com ",e.administrador,", que administra a fazenda.")}}function Ln(n,r){if(n&1&&(l(0,"p",23)(1,"strong"),s(2),i(),s(3),_(4,"date"),b(5,In,2,3,"a",24)(6,Nn,2,1,"span",25),i()),n&2){let e=r.$implicit;t(2),v(e.nome),t(),F(": vence em ",fe(4,4,e.validade,"dd/MM/yyyy","UTC")," (",e.faltam===0?"hoje":e.faltam===1?"amanh\xE3":"faltam "+e.faltam+" dias","). "),t(2),u(e.ehAdministrador?5:6)}}function Rn(n,r){if(n&1&&(l(0,"div",5),p(1,"i",21),l(2,"div",22)(3,"p",19),s(4,"Plano perto do vencimento"),i(),Q(5,Ln,7,8,"p",23,fn),i()()),n&2){let e=q();t(5),U(e.vencendo())}}function Fn(n,r){n&1&&(l(0,"span",26),s(1,"(vencido)"),i())}function Pn(n,r){if(n&1&&(l(0,"p",3),s(1),_(2,"date"),b(3,Fn,2,0,"span",26),i()),n&2){let e=r,o=q();t(),y(" V\xE1lido at\xE9 ",$(2,2,e,"dd/MM/yyyy")," "),t(2),u(o.vencida(e)?3:-1)}}function An(n,r){n&1&&p(0,"p-button",10)}function jn(n,r){n&1&&p(0,"p-skeleton",12)}function On(n,r){n&1&&(l(0,"span",26),s(1,"(vencida)"),i())}function Vn(n,r){if(n&1&&(s(0),_(1,"date"),b(2,On,2,0,"span",26)),n&2){let e=r,o=q(3);y(" Assinatura at\xE9 ",$(1,2,e,"dd/MM/yyyy")," "),t(2),u(o.vencida(e)?2:-1)}}function Hn(n,r){n&1&&s(0," Selecionada ")}function Qn(n,r){n&1&&s(0," Entrar ")}function Un(n,r){if(n&1){let e=N();l(0,"button",29),x("click",function(){let a=w(e).$implicit,c=q(2);return g(c.entrar(a.id))}),l(1,"div",30)(2,"div",31),p(3,"i",32),i(),p(4,"p-tag",33),i(),l(5,"h3",34),s(6),i(),l(7,"p",3),s(8),i(),l(9,"div",35)(10,"span",25),b(11,Vn,3,5),i(),l(12,"span",36),b(13,Hn,1,0)(14,Qn,1,0),p(15,"i",37),i()()()}if(n&2){let e,o=r.$implicit,a=q(2);pe("border-primary",o.id===a.sharedService.fazendaSelecionadaId())("border-border",o.id!==a.sharedService.fazendaSelecionadaId()),t(4),d("value",o.administradorId===a.sharedService.usuarioId()?"Administrador":"Operador")("severity",o.administradorId===a.sharedService.usuarioId()?"info":"secondary"),t(2),v(o.nome),t(2),v(o.endereco),t(3),u((e=o.administrador==null?null:o.administrador.validade)?11:-1,e),t(2),u(o.id===a.sharedService.fazendaSelecionadaId()?13:14)}}function $n(n,r){n&1&&(l(0,"div",28),p(1,"i",38),s(2," Nenhuma fazenda vinculada ao seu usu\xE1rio. "),i())}function Gn(n,r){if(n&1&&Q(0,Un,16,10,"button",27,fn,!1,$n,3,0,"div",28),n&2){let e=q();U(e.sharedService.fazendas())}}function Zn(n,r){if(n&1){let e=N();l(0,"p-button",39),x("onClick",function(){w(e);let a=q();return g(a.editar())}),i()}n&2&&d("text",!0)("rounded",!0)}function Wn(n,r){n&1&&(l(0,"span",44),p(1,"select",45)(2,"select",46),l(3,"select",47),p(4,"option",48)(5,"option",49)(6,"option",50)(7,"option",51),i()(),l(8,"span",44),p(9,"button",52)(10,"button",53)(11,"button",54)(12,"button",55),i(),l(13,"span",44),p(14,"select",56)(15,"select",57),i(),l(16,"span",44),p(17,"button",58)(18,"button",59),i(),l(19,"span",44),p(20,"button",60)(21,"button",61),i(),l(22,"span",44),p(23,"button",62)(24,"button",63)(25,"button",64)(26,"button",65)(27,"button",66),i(),l(28,"span",44),p(29,"select",67)(30,"button",68),i(),l(31,"span",44),p(32,"button",69)(33,"button",70)(34,"button",71),i(),l(35,"span",44),p(36,"button",72),i())}function Yn(n,r){if(n&1){let e=N();l(0,"div",15)(1,"p-editor",40),x("onTextChange",function(a){w(e);let c=q();return g(c.alterarTexto(a))}),E(2,Wn,37,0,"ng-template",null,0,he),i(),l(4,"div",41)(5,"p-button",42),x("onClick",function(){w(e);let a=q();return g(a.cancelar())}),i(),l(6,"p-button",43),x("onClick",function(){w(e);let a=q();return g(a.salvar())}),i()()()}if(n&2){let e=q();t(),qe(be(5,Bn)),d("ngModel",e.rascunho),t(4),d("outlined",!0),t(),d("loading",e.sharedService.loadingResource())}}function Jn(n,r){if(n&1&&(l(0,"div",16),p(1,"div",73),i()),n&2){let e=q();t(),d("innerHTML",e.novidadesHtml(),te)}}function Kn(n,r){n&1&&(l(0,"p",17),s(1,"Nenhuma novidade por enquanto."),i())}var un=class n{sharedService=f(Ie);httpService=f(je);router=f(Ee);dashboardService=f(Oe);toastService=f(Me);sanitizer=f(Ce);hoje=new Date;editando=!1;rascunho="";novidadesHtml=T(()=>this.sanitizer.bypassSecurityTrustHtml(this.dashboardService.novidades()));pendentes=H([]);hojeTexto=W();vencidas=T(()=>{let r=this.pendentes().filter(c=>c.situacao==="ABERTO"&&String(c.dataVencimento).slice(0,10)<this.hojeTexto),e=r.filter(c=>!Z(c.tipo)),o=r.filter(c=>Z(c.tipo)),a=c=>c.reduce((m,k)=>m+k.valor,0);return{aPagar:e.length,valorAPagar:a(e),aReceber:o.length,valorAReceber:a(o)}});plano=H(null);nomesPlanos={OPERADOR:"Operador",STARTER:"Starter",PLUS:"Plus",PRO:"Pro",MASTER:"Master"};vencendo=T(()=>{let r=this.sharedService.parametros().find(c=>c.chave==="geral.diasAvisoVencimento")?.valor??15,e=W(),o=new Date(`${e}T00:00:00Z`);o.setUTCDate(o.getUTCDate()+r);let a=o.toISOString().slice(0,10);return this.sharedService.fazendas().filter(c=>{let m=c.administrador?.validade?String(c.administrador.validade).slice(0,10):"";return!!m&&m>=e&&m<=a}).map(c=>{let m=String(c.administrador?.validade).slice(0,10),k=Math.round((Date.parse(`${m}T00:00:00Z`)-Date.parse(`${e}T00:00:00Z`))/864e5);return{id:c.id,nome:c.nome,validade:m,faltam:k,ehAdministrador:c.administradorId===this.sharedService.usuarioId(),administrador:c.administrador?.nome??"o administrador",plano:c.administrador?.plano}})});podeCriarFazenda=T(()=>{let r=this.plano();return!r||r.plano==="OPERADOR"||!r.emVigor?!1:r.limiteFazendas===null||r.fazendasAdministradas<r.limiteFazendas});nomePlano(r){return r?this.nomesPlanos[r]??r:"\u2014"}constructor(){this.httpService.buscarPlanoUsuario().pipe(V(1)).subscribe({next:r=>this.plano.set(r)}),ee(()=>{this.sharedService.fazenda()&&this.httpService.buscarLancamentos().pipe(V(1)).subscribe({next:r=>this.pendentes.set(r.lancamentos)})})}vencida(r){return new Date(r)<this.hoje}entrar(r){if(r===this.sharedService.fazendaSelecionadaId()){this.router.navigate(["/app/dashboard"]);return}this.sharedService.trocarFazenda(r)}editar(){this.rascunho=this.dashboardService.novidades(),this.editando=!0}alterarTexto(r){this.rascunho=r.htmlValue??""}cancelar(){this.editando=!1}salvar(){this.dashboardService.salvarNovidades(this.rascunho??""),this.editando=!1,this.toastService.abrirToast("success","Novidades salvas.")}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=I({type:n,selectors:[["app-dashboard"]],decls:33,vars:9,consts:[["header",""],[1,"text-xs","uppercase","tracking-wide","text-muted-foreground"],[1,"font-display","text-3xl","font-bold"],[1,"text-sm","text-muted-foreground"],["routerLink","/app/caixa/posicionamento",1,"mt-6","flex","items-start","gap-3","rounded-lg","border","border-amber-500","bg-amber-500/10","p-4","text-sm","transition","hover:bg-amber-500/15"],[1,"mt-6","flex","items-start","gap-3","rounded-lg","border","border-amber-500","bg-amber-500/10","p-4","text-sm"],[1,"mt-6"],[1,"flex","flex-wrap","items-center","justify-between","gap-3"],[1,"font-display","text-xl","font-bold"],[1,"font-display","text-lg","font-semibold"],["label","Nova fazenda","icon","pi pi-plus","size","small","routerLink","/app/nova-fazenda"],[1,"mt-3","grid","gap-4","sm:grid-cols-2","lg:grid-cols-3"],["height","9rem","styleClass","w-full rounded-lg"],[1,"flex","items-center","justify-between","gap-3"],["icon","pi pi-pencil","pTooltip","Editar novidades","ariaLabel","Editar novidades",3,"text","rounded"],[1,"mt-3","flex","flex-col","gap-3"],[1,"ql-snow","mt-3"],[1,"mt-3","text-sm","text-muted-foreground"],[1,"pi","pi-exclamation-triangle","mt-0.5","text-amber-600"],[1,"font-semibold","text-amber-700"],[1,"mt-1","text-xs","text-muted-foreground"],[1,"pi","pi-clock","mt-0.5","text-amber-600"],[1,"flex-1"],[1,"mt-1"],["routerLink","/checkout",1,"font-medium","text-primary","hover:underline",3,"queryParams"],[1,"text-muted-foreground"],[1,"ml-1","font-semibold","text-destructive"],["type","button",1,"group","block","rounded-lg","border","bg-card","p-5","text-left","shadow-sm","transition","hover:border-primary","hover:shadow-md",3,"border-primary","border-border"],[1,"rounded-lg","border","border-dashed","border-border","p-5","text-sm","text-muted-foreground"],["type","button",1,"group","block","rounded-lg","border","bg-card","p-5","text-left","shadow-sm","transition","hover:border-primary","hover:shadow-md",3,"click"],[1,"flex","items-start","justify-between","gap-3"],[1,"grid","h-10","w-10","shrink-0","place-items-center","rounded-full","bg-primary/10"],[1,"pi","pi-home","text-primary"],[3,"value","severity"],[1,"mt-3","font-display","text-lg","font-bold"],[1,"mt-3","flex","items-center","justify-between","text-xs"],[1,"font-medium","text-primary","group-hover:underline"],[1,"pi","pi-arrow-right","text-xs"],[1,"pi","pi-info-circle","mr-1"],["icon","pi pi-pencil","pTooltip","Editar novidades","ariaLabel","Editar novidades",3,"onClick","text","rounded"],[3,"onTextChange","ngModel"],[1,"flex","justify-end","gap-2"],["label","Cancelar","severity","secondary",3,"onClick","outlined"],["label","Salvar","icon","pi pi-check",3,"onClick","loading"],[1,"ql-formats"],[1,"ql-font"],[1,"ql-size"],[1,"ql-header"],["value","1"],["value","2"],["value","3"],["selected",""],["type","button","aria-label","Negrito",1,"ql-bold"],["type","button","aria-label","It\xE1lico",1,"ql-italic"],["type","button","aria-label","Sublinhado",1,"ql-underline"],["type","button","aria-label","Tachado",1,"ql-strike"],["aria-label","Cor do texto",1,"ql-color"],["aria-label","Cor de fundo",1,"ql-background"],["type","button","value","sub","aria-label","Subscrito",1,"ql-script"],["type","button","value","super","aria-label","Sobrescrito",1,"ql-script"],["type","button","aria-label","Cita\xE7\xE3o",1,"ql-blockquote"],["type","button","aria-label","Bloco de c\xF3digo",1,"ql-code-block"],["type","button","value","ordered","aria-label","Lista numerada",1,"ql-list"],["type","button","value","bullet","aria-label","Lista com marcadores",1,"ql-list"],["type","button","value","check","aria-label","Lista de tarefas",1,"ql-list"],["type","button","value","-1","aria-label","Diminuir recuo",1,"ql-indent"],["type","button","value","+1","aria-label","Aumentar recuo",1,"ql-indent"],["aria-label","Alinhamento",1,"ql-align"],["type","button","value","rtl","aria-label","Dire\xE7\xE3o do texto",1,"ql-direction"],["type","button","aria-label","Link",1,"ql-link"],["type","button","aria-label","Imagem",1,"ql-image"],["type","button","aria-label","V\xEDdeo",1,"ql-video"],["type","button","aria-label","Limpar formata\xE7\xE3o",1,"ql-clean"],[1,"ql-editor","p-0",3,"innerHTML"]],template:function(e,o){if(e&1&&(l(0,"div")(1,"p",1),s(2,"In\xEDcio"),i(),l(3,"h1",2),s(4),i(),l(5,"p",3),s(6,"Escolha a fazenda para come\xE7ar ou veja as novidades do aplicativo."),i()(),b(7,Mn,9,3,"a",4),b(8,Rn,7,0,"div",5),l(9,"p-card",6)(10,"div",7)(11,"div")(12,"p",1),s(13,"Seu plano"),i(),l(14,"p",8),s(15),i()(),b(16,Pn,4,5,"p",3),i()(),l(17,"section",6)(18,"div",7)(19,"h2",9),s(20,"Suas fazendas"),i(),b(21,An,1,0,"p-button",10),i(),l(22,"div",11),b(23,jn,1,0,"p-skeleton",12)(24,Gn,3,1),i()(),l(25,"p-card",6)(26,"div",13)(27,"h2",9),s(28,"Novidades"),i(),b(29,Zn,1,2,"p-button",14),i(),b(30,Yn,7,6,"div",15)(31,Jn,2,1,"div",16)(32,Kn,2,0,"p",17),i()),e&2){let a,c;t(4),y(" Ol\xE1",o.sharedService.nomeUsuario()?", "+o.sharedService.nomeUsuario():"","! "),t(3),u(o.vencidas().aPagar>0||o.vencidas().aReceber>0?7:-1),t(),u(o.vencendo().length>0?8:-1),t(7),v(o.nomePlano((a=o.plano())==null?null:a.plano)),t(),u((c=(c=o.plano())==null?null:c.validade)?16:-1,c),t(5),u(o.podeCriarFazenda()?21:-1),t(2),u(o.sharedService.fazendaCarregada()?24:23),t(6),u(o.sharedService.papel()==="MASTER"&&!o.editando?29:-1),t(),u(o.editando?30:o.dashboardService.novidades()?31:32)}},dependencies:[$e,Ue,We,He,Je,Ye,Ke,Ze,Xe,en,nn,on,tn,rn,ln,an,dn,bn,j,cn,sn,Ae,Fe,Pe,Le,Re,Te,Se,ge,xe],encapsulation:2})};export{un as DashboardComponent};
